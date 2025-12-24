import gsaConfig from "../../../config/gsa";
import { ResponseType } from "axios";
import AnthropicAPI from "../anthropic-api";
import { env } from "process";
import { backOff } from "exponential-backoff";
import SystemConfig from "../../model/system-config";
import { warning } from "../log";
import { GSAConfig, Opportunity, Query, SearchResult } from "./type";
import { DefaultSummaryPrompt } from "./constant";
import { DefaultAwardedContractSummaryPrompt } from "../usaspending/constant";
import { agent } from "../agent";
import { sendRequest } from "../api/axios";
import { parseDateToEN_USString } from "../date";
import axios from "axios";

const gsa = gsaConfig({ env });

export const POSTED_DAYS: { [key: string]: number } = {
    "past_day": 24 * 60 * 60 * 1000,
    "past_week": 7 * 24 * 60 * 60 * 1000,
    "past_month": 30 * 24 * 60 * 60 * 1000,
    "past_year": 364 * 24 * 60 * 60 * 1000
}

export const DUE_DAYS: { [key: string]: number } = {
    "next_30_days": 30 * 24 * 60 * 60 * 1000,
    "next_3_months": 90 * 24 * 60 * 60 * 1000,
    "next_12_months": 365 * 24 * 60 * 60 * 1000
}

export const process_search_query = (search_query: string): string => {
    return `&q=${search_query}`
}

export const process_due_data = (due_date: string): string => {
    if (due_date === "active_only") {
        return "&status=active"
    } else {
        const now = new Date()
        let rdlto: Date;
        if (due_date in DUE_DAYS) {
            rdlto = new Date(now.getTime() + DUE_DAYS[due_date]);
        } else {
            rdlto = now
        }
        let rdlfrom = now;
        return `&rdlfrom=${parseDateToEN_USString(rdlfrom)}&rdlto=${parseDateToEN_USString(rdlto)}`
    }
}

export const process_posted_data = (posted_date: string, len?: number): string => {
    const now = new Date()
    let postedFrom: Date;
    if (posted_date in POSTED_DAYS) {
        postedFrom = new Date(now.getTime() - (len ? len : 1) * POSTED_DAYS[posted_date]);
    } else {
        postedFrom = now
    }
    let postedTo = now;
    return `&postedFrom=${parseDateToEN_USString(postedFrom)}&postedTo=${parseDateToEN_USString(postedTo)}`
}


export const process_set_aside_code = (set_aside_code: string): string => {
    return set_aside_code === "" ? "" : `&typeOfSetAside=${set_aside_code}`
}

export const process_type = (type: string, contract_type: string[]): string => {
    contract_type.push(type)
    return `&ptype=${contract_type.join(",")}`
}

export const process_naics_codes = (naics_codes: number[]): string => {
    return Array.isArray(naics_codes) ? (naics_codes.length === 0 ? "" : `&ncode=${naics_codes.join(",")}`) : `&ncode=${naics_codes}`
}

export const process_agency = (agencies: string[]): string => {
    return agencies.length === 0 ? "" : `&subtier=${agencies.join(",")}`
}

export const makeSearchQuery = (query: Query): string => {
    let query_str = ""
    query_str += process_search_query(query.search);
    query_str += process_posted_data(query.posted_date);
    query_str += process_due_data(query.due_date);
    query_str += process_type(query.type, query.contract_type || []);
    query_str += process_set_aside_code(query.set_aside_code);
    query_str += process_naics_codes(query.naics_codes || []);
    query_str += process_agency(query.department_agency || []);
    return query_str
}

const getDescription = async (descriptionLink: string): Promise<string> => {
    const options = {
        method: 'GET',
        url: descriptionLink,
        headers: { 'content-type': 'application/json' },
        agent
    }
    try {
        let result = await backOff(() => sendRequest(options));
        return result.data.description
    } catch (error) {
        throw new Error("An error occurred on the gsa server")
    }
}

const getSummaryText = async (noticeId: string, descriptionLink: string, summaryPrompt: string): Promise<string | undefined> => {
    try {
        const result = await getDescription(descriptionLink)
        if (result) {
            return await AnthropicAPI.summarize(noticeId, result, summaryPrompt)
        }
    } catch (error) {
        warning("Text can't be summarized")
        return undefined
    }
}

const getReourceLinks = async (resourceLinks: string[]) => {
    let results = Promise.all(resourceLinks.map(async (item: string) => {
        const options = {
            method: 'GET',
            url: item,
            headers: { 'content-type': 'application/json' },
            agent,
            responseType: 'stream' as ResponseType
        }
        try {
            let result = await backOff(() => sendRequest(options))
            const fileNameStr = result.headers['content-disposition']
            const fileNameMatch = fileNameStr.match(/filename\*?=(?:UTF-8'')?(.+)/)
            const lastModified = result.headers['last-modified']
            const fileName = fileNameMatch && fileNameMatch[1] ? fileNameMatch[1] : undefined;
            return {
                href: item,
                fileName,
                lastModified
            }
        } catch (error) {
            warning("It is fail to get file name")
            return {
                href: item,
                fileName: undefined
            }
        }
    }))
    return await results
}

class GSAClient {
    gsaConfig: GSAConfig
    constructor() {
        this.gsaConfig = gsa;
    }
    async search(query: Query): Promise<SearchResult> {
        let query_str = makeSearchQuery(query)
        const options = {
            method: 'GET',
            url: `https://api.sam.gov/opportunities/v2/search?limit=${query.limit}&offset=${query.offset}&api_key=${this.gsaConfig.gsaAPIKey}${query_str}`,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let res = await backOff(() => sendRequest(options));
            if (res.status === 200) {
                const systemConfig = await SystemConfig.find()
                let summaryPrompt = DefaultSummaryPrompt
                if (systemConfig) {
                    summaryPrompt = systemConfig.summaryPrompt
                } else {
                    await SystemConfig.insert({
                        summaryPrompt,
                        awardedContractSummaryPrompt: DefaultAwardedContractSummaryPrompt
                    })
                }
                let results = Promise.all(res.data.opportunitiesData.map(async (item: Opportunity) => {
                    const descriptionLink = `${item.description}&api_key=${this.gsaConfig.gsaAPIKey}`
                    const summaryText = await getSummaryText(item.noticeId, descriptionLink, summaryPrompt)
                    item.summaryText = summaryText
                    return item
                }))
                res.data.opportunitiesData = await results;
                return res.data
            } else {
                throw new Error("An error occurred on the gsa server")
            }
        } catch (error) {
            throw new Error("An error occurred on the gsa server")
        }
    }

    async findOne(id: string): Promise<SearchResult> {
        const options = {
            method: 'GET',
            url: `https://api.sam.gov/opportunities/v2/search?noticeid=${id}&limit=1&api_key=${this.gsaConfig.gsaAPIKey}`,
            headers: { 'content-type': 'application/json' },
            agent
        }

        try {
            let res = await backOff(() => sendRequest(options))
            if (res.status === 200) {
                const systemConfig = await SystemConfig.find()
                let summaryPrompt = DefaultSummaryPrompt
                if (systemConfig) {
                    summaryPrompt = systemConfig.summaryPrompt
                } else {
                    await SystemConfig.insert({
                        summaryPrompt,
                        awardedContractSummaryPrompt: DefaultAwardedContractSummaryPrompt
                    })
                }
                let results = Promise.all(res.data.opportunitiesData.map(async (item: Opportunity) => {
                    const descriptionLink = `${item.description}&api_key=${this.gsaConfig.gsaAPIKey}`;
                    const summaryText = await getSummaryText(item.noticeId, descriptionLink, summaryPrompt)
                    item.summaryText = summaryText
                    const resourceLinks = await getReourceLinks(item.resourceLinks || []);
                    item.resourceLinks = resourceLinks
                    return item
                }))
                res.data.opportunitiesData = await results;
                return res.data
            } else {
                throw new Error("An error occurred on the gsa server")
            }
        } catch (error) {
            throw new Error("An error occurred on the gsa server")
        }
    }

    async getDescription(link: string): Promise<string> {
        const descriptionLink = `${link}&api_key=${this.gsaConfig.gsaAPIKey}`;
        const result = await getDescription(descriptionLink);
        return result || ""
    }
    async getSimilarOpportunities(naicsCode: number): Promise<SearchResult> {
        const options = {
            method: 'GET',
            url: `https://api.sam.gov/opportunities/v2/search?ncode=${naicsCode}&limit=4&api_key=${this.gsaConfig.gsaAPIKey}${process_posted_data("past_year")}`,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let res = await backOff(() => sendRequest(options));
            if (res.status === 200) {
                const systemConfig = await SystemConfig.find()
                let summaryPrompt = DefaultSummaryPrompt
                if (systemConfig) {
                    summaryPrompt = systemConfig.summaryPrompt
                } else {
                    await SystemConfig.insert({
                        summaryPrompt,
                        awardedContractSummaryPrompt: DefaultAwardedContractSummaryPrompt,
                    })
                }
                let results = Promise.all(res.data.opportunitiesData.map(async (item: Opportunity) => {
                    const descriptionLink = `${item.description}&api_key=${this.gsaConfig.gsaAPIKey}`;
                    const summaryText = await getSummaryText(item.noticeId, descriptionLink, summaryPrompt)
                    item.summaryText = summaryText;
                    return item
                }))
                res.data.opportunitiesData = await results;
                return res.data
            } else {
                throw new Error("An error occurred on the gsa server")
            }
        } catch (error) {
            throw new Error("An error occurred on the gsa server")
        }
    }
    async getPastPerformanceBenchmarks(naicCodes: number[]): Promise<any> {
        const options = {
            method: 'GET',
            url: `https://api.sam.gov/opportunities/v2/search?${process_naics_codes(naicCodes)}&limit=20&api_key=${this.gsaConfig.gsaAPIKey}${process_posted_data("past_year", 1)}`,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let res = await backOff(() => sendRequest(options));
            if (res.status === 200) {
                return res.data
            } else {
                throw new Error("An error occurred on the gsa server")
            }
        } catch (error) {
            throw new Error("An error occurred on the gsa server")
        }
    }
}

export default new GSAClient()
import { AwardedContracts, TopContractors, Transaction, Transactions, AwardedContract, Agency, SalesInMillion, DetailAwardData, CompetitorAnalysis, BidSuccessRate } from "./type";
import { backOff } from "exponential-backoff";
import SystemConfig from "../../model/system-config";
import { DefaultSummaryPrompt } from "../gsa/constant";
import { SubContractor } from "../google/type";
import GoogleClient from "../google";
import { AwardContractFields, DefaultAwardedContractSummaryPrompt, SubAwardFields } from "./constant";
import AnthropicAPI from "../anthropic-api";
import { warning } from "../log";
import { POSTED_DAYS } from "../gsa";
import { agent } from "../agent";
import { sendRequest } from "../api/axios";
import { parseDateToEN_CAString } from "../date";
import axios from "axios";


const getAwardedContractSummaryText = async (award_id: string, awarded_contract: AwardedContract, summaryPrompt: string) => {
    try {
        return await AnthropicAPI.summarize(award_id, JSON.stringify(awarded_contract), summaryPrompt)
    } catch (error) {
        warning("Awarded Contract Text can't be summarized")
        return undefined
    }
}

class UsaSpending {
    async getTopContractors(): Promise<TopContractors> {
        const link = `https://api.usaspending.gov/api/v2/search/spending_by_category/recipient`
        const requestBody = {
            filters: {},
            category: "recipient",
            limit: 4,
            page: 1,
            sort: "aggregated_amount",
            order: "desc"
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await backOff(() => sendRequest(options));
            return res.data
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getAwardedContractsOfAgency(naicsCodes: number[], award_type_codes: string[], agencyName: string): Promise<AwardedContract[]> {
        const link = `https://api.usaspending.gov/api/v2/search/spending_by_award`
        const now = new Date()
        const start_date = parseDateToEN_CAString(new Date(now.getTime() - 5 * POSTED_DAYS['past_year']));
        const end_date = parseDateToEN_CAString(now);
        const requestBody = {
            filters: {
                award_type_codes,
                naics_codes: Array.isArray(naicsCodes) ? naicsCodes : [naicsCodes],
                agencies: [
                    {
                        type: "awarding",
                        tier: "toptier",
                        name: agencyName
                    }
                ],
                time_period: [
                    { "start_date": start_date, "end_date": end_date }
                ]
            },
            fields: AwardContractFields,
            limit: 100,
            page: 1,
            sort: "Award Amount",
            order: "desc",
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await backOff(() => sendRequest(options))
            return res.data.results
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }
    async getTotalObligatedAmount(naicsCodes: number[], award_type_codes: string[], agencyName: string): Promise<SalesInMillion> {
        try {
            const awardContracts = (await this.getAwardedContractsOfAgency(naicsCodes, award_type_codes, agencyName))
            const totalObligation = awardContracts.reduce((sum: SalesInMillion, item: AwardedContract) => {
                switch (item["Contract Award Type"]) {
                    case "BPA CALL":
                        sum.fixed_price += item["Total Outlays"]
                        break
                    case "PURCHASE ORDER":
                        sum.cost_plus += item["Total Outlays"]
                        break
                    case "DELIVERY ORDER":
                        sum.time_materials += item["Total Outlays"]
                        break
                    case "DEFINITIVE CONTRACT":
                        sum.indefinite_delivery += item["Total Outlays"]
                        break;
                    default:
                        break
                }
                return sum
            }, {
                agency_name: agencyName,
                fixed_price: 0,
                cost_plus: 0,
                time_materials: 0,
                indefinite_delivery: 0
            })
            return totalObligation
        } catch (error) {
            warning(`It is fail to get total obligated amount of agency ${agencyName}`)
        }
        return {
            agency_name: agencyName,
            fixed_price: 0,
            cost_plus: 0,
            time_materials: 0,
            indefinite_delivery: 0
        }
    }
    async getSalesInMillions(naicsCodes: number[]): Promise<SalesInMillion[]> {
        try {
            const award_type_codes = await this.getAwardTypeCodes()
            const agencies = await this.getToptierAgencies()
            const results = Promise.all(agencies.map(async (agency: Agency) => {
                const salesInMillion = this.getTotalObligatedAmount(naicsCodes, award_type_codes, agency.agency_name)
                return salesInMillion
            }))
            const salesInMillions = await results;
            return salesInMillions.filter((item: SalesInMillion) => {
                return item.fixed_price + item.cost_plus + item.time_materials + item.indefinite_delivery > 0
            }).sort((a: SalesInMillion, b: SalesInMillion) => {
                return (b.fixed_price + b.cost_plus + b.time_materials + b.indefinite_delivery) - (a.fixed_price + a.cost_plus + a.time_materials + a.indefinite_delivery)
            }).slice(0, 5)
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getToptierAgencies(): Promise<Agency[]> {
        const link = `https://api.usaspending.gov/api/v2/references/toptier_agencies/`
        const options = {
            method: 'GET',
            url: link,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let result = await backOff(() => sendRequest(options));
            return result.data.results
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getAwardsWithAwardID(awardId: number): Promise<DetailAwardData> {
        const link = `https://api.usaspending.gov/api/v2/awards/${awardId}`
        const options = {
            method: 'GET',
            url: link,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let result = await sendRequest(options);
            return result.data
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getAwardTypeCodes(): Promise<string[]> {
        const link = "https://api.usaspending.gov/api/v2/references/award_types"
        const options = {
            method: 'GET',
            url: link,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            let result = await backOff(() => sendRequest(options));
            return Object.keys(result.data.contracts)
        } catch (error) {
            throw new Error("An error occurred on the gsa server")
        }
    }

    async getAwardedContracts(naicsCodes: number[], limit: number, isSummary: boolean): Promise<AwardedContracts> {
        const systemConfig = await SystemConfig.find()
        let awardedContractSummaryPrompt = DefaultAwardedContractSummaryPrompt
        if (systemConfig) {
            awardedContractSummaryPrompt = systemConfig.awardedContractSummaryPrompt
        } else {
            await SystemConfig.insert({
                awardedContractSummaryPrompt,
                summaryPrompt: DefaultSummaryPrompt
            })
        }
        const link = "https://api.usaspending.gov/api/v2/search/spending_by_award"
        const award_type_codes = await this.getAwardTypeCodes()
        const requestBody = {
            filters: {
                award_type_codes,
                naics_codes: Array.isArray(naicsCodes) ? naicsCodes : [naicsCodes]
            },
            fields: AwardContractFields,
            limit,
            page: 1,
            sort: "Award Amount",
            order: "desc"
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await sendRequest(options)
            if (isSummary) {
                let results = Promise.all(res.data.results.map(async (item: AwardedContract) => {
                    const summaryText = await getAwardedContractSummaryText(item["Award ID"], item, awardedContractSummaryPrompt)
                    item.summaryText = summaryText
                    return item
                }))
                let new_results = await results
                return {
                    ...res.data,
                    results: new_results
                }
            } else {
                return res.data
            }
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getSpendingByTransaction(naicsCodes: number[]): Promise<Transactions> {
        const now = new Date()
        const start_date = parseDateToEN_CAString(new Date(now.getTime() - POSTED_DAYS['past_year']));
        const end_date = parseDateToEN_CAString(now);
        const link = `https://api.usaspending.gov/api/v2/search/spending_by_transaction`
        const award_type_codes = await this.getAwardTypeCodes()
        const requestBody = {
            filters: {
                award_type_codes,
                naics_codes: naicsCodes
            },
            fields: SubAwardFields,
            award_type_codes: [],
            recipient_type_names: ["Subrecipients"],
            time_period: [
                {
                    start_date,
                    end_date
                }
            ],
            limit: 4,
            page: 1,
            sort: "Transaction Amount",
            order: "desc"
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await sendRequest(options)
            return res.data
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }
    async getSubContractors(naicsCodes: number[]): Promise<SubContractor[]> {
        try {
            const transactions = await this.getSpendingByTransaction(naicsCodes)
            const results = Promise.all(transactions.results.map(async (item: Transaction) => {
                const contractor = await GoogleClient.getSubContractor(item)
                return contractor
            }))
            const subContractors = await results
            return subContractors.filter((item: SubContractor) => item !== undefined)
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }

    async getCompetitorAnalysis(naicsCodes: number[]): Promise<CompetitorAnalysis[]> {
        try {
            const results = await this.getAwardedContracts(naicsCodes, 100, false)
            return results.results.reduce((sum: any[], item: AwardedContract) => {
                if (sum.find((val) => val.agency === item["Awarding Agency"])) {
                    return sum.map((val) => {
                        if (val.agency === item["Awarding Agency"]) {
                            return {
                                ...val,
                                contracts_won: val.contracts_won + 1,
                                total_awarded: val.total_awarded + item["Total Outlays"]
                            }
                        }
                        return val
                    })
                } else {
                    return [...sum, {
                        agency: item["Awarding Agency"],
                        contracts_won: 1,
                        total_awarded: item["Total Outlays"]
                    }]
                }
            }, [])
        } catch {
            throw new Error("An error occurred on the usaspending server")
        }
    }
    async getBidSuccessRate(naicsCodes: number[]): Promise<BidSuccessRate[]> {
        const now = new Date()
        const start_date = parseDateToEN_CAString(new Date(now.getTime() - 5 * POSTED_DAYS['past_year']));
        const end_date = parseDateToEN_CAString(now);
        const link = "https://api.usaspending.gov/api/v2/search/spending_over_time"
        const award_type_codes = await this.getAwardTypeCodes()
        const requestBody = {
            filters: {
                award_type_codes,
                naics_codes: Array.isArray(naicsCodes) ? naicsCodes : [naicsCodes],
                time_period: [
                    { "start_date": start_date, "end_date": end_date }
                ]
            },
            group: "fiscal_year"
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await sendRequest(options)
            const data = res.data.results.map((item) => {
                return {
                    total_bids: item.aggregated_amount * 1.5,
                    awarded_bids: item.aggregated_amount,
                    time_period: item.time_period
                }
            })
            return data
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }
    async getPastPerformanceBenchmarks(naicsCodes: number[]): Promise<any> {
        const link = `https://api.usaspending.gov/api/v2/search/spending_by_award`
        const now = new Date()
        const start_date = parseDateToEN_CAString(new Date(now.getTime() - 5 * POSTED_DAYS['past_year']))
        const end_date = parseDateToEN_CAString(now)
        const award_type_codes = await this.getAwardTypeCodes()
        const requestBody = {
            filters: {
                award_type_codes,
                naics_codes: Array.isArray(naicsCodes) ? naicsCodes : [naicsCodes],
                time_period: [
                    { "start_date": start_date, "end_date": end_date }
                ]
            },
            fields: AwardContractFields,
            limit: 100,
            page: 1,
            sort: "Award Amount",
            order: "desc"
        }
        const options = {
            method: "post",
            url: link,
            headers: { 'content-type': 'application/json' },
            agent,
            data: requestBody
        }
        try {
            let res = await sendRequest(options)
            return res.data.results
        } catch (error) {
            throw new Error("An error occurred on the usaspending server")
        }
    }
}



export default new UsaSpending()
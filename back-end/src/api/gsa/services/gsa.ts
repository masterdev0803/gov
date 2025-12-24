/**
 * gsa service
 */
import { Query, SearchResult } from "@/src/utils/gsa/type";
import { AwardedContracts, BidSuccessRate, CompetitorAnalysis, SalesInMillion, TopContractors } from "@/src/utils/usaspending/type";
import GSAClient from "../../../utils/gsa";
import UsaSpendingClient from "../../../utils/usaspending";
import { SubContractor } from "@/src/utils/google/type";

export default () => ({
    async search(query: Query): Promise<SearchResult> {
        return await GSAClient.search(query)
    },
    async findOne(id: string): Promise<SearchResult> {
        return await GSAClient.findOne(id)
    },
    async getDescription(link: string): Promise<string> {
        return await GSAClient.getDescription(link)
    },
    async getTopContractors(): Promise<TopContractors> {
        return await UsaSpendingClient.getTopContractors()
    },
    async getSimilarOpportunities(naicsCode: number): Promise<SearchResult> {
        return await GSAClient.getSimilarOpportunities(naicsCode)
    },
    async getAwardedContracts(naicsCodes: number[]): Promise<AwardedContracts> {
        return await UsaSpendingClient.getAwardedContracts(naicsCodes, 4, true)
    },
    async getSubContractors(naicsCodes: number[]): Promise<SubContractor[]> {
        return await UsaSpendingClient.getSubContractors(naicsCodes)
    },
    async getSalesInMillions(naicsCodes: number[]): Promise<SalesInMillion[]> {
        return await UsaSpendingClient.getSalesInMillions(naicsCodes)
    },
    async getCompetitorAnalysis(naicsCodes: number[]): Promise<CompetitorAnalysis[]> {
        return await UsaSpendingClient.getCompetitorAnalysis(naicsCodes)
    },
    async getBidSuccessRate(naicsCodes: number[]): Promise<BidSuccessRate[]> {
        return await UsaSpendingClient.getBidSuccessRate(naicsCodes)
    },
    async getPastPerformanceBenchmarks(naicsCodes: number[]): Promise<any> {
        return await GSAClient.getPastPerformanceBenchmarks(naicsCodes)
    }
});

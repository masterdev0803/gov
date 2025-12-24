import { useStoreState } from "zustand-x";
import { CompetitorAnalysisContextType } from "./context";
import { fetchData } from "@/api/axiosInstance";
import { CompetitorAnalysisStore } from "./store";
import { encode } from "querystring";

export const useCompetitorAnalysis = (): CompetitorAnalysisContextType => {
    const [competitorAnalysis, setCompetitorAnalysis] = useStoreState(CompetitorAnalysisStore, "competitorAnalysis");
    const [loading, setLoading] = useStoreState(CompetitorAnalysisStore, "loading");
    const [error, setError] = useStoreState(CompetitorAnalysisStore, "error");
    const loadCompetitorAnalysis = (naicsCodes: number[]) => {
        const params = {
            naicsCodes
        }
        const paramStr = encode(params)
        setLoading(true)
        fetchData(`/gsa/competitor-analysis?${paramStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setCompetitorAnalysis({
                    naicsCodes,
                    competitorAnalysis: result.data
                })
            }
        }).catch((err) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        competitorAnalysis,
        loading,
        error,
        loadCompetitorAnalysis
    }
}
import { fetchData } from "@/api/axiosInstance";
import { encode } from "querystring";
import { useStoreState } from "zustand-x";
import { SimilarOpportunityStore } from "./store";
import { SimilarOpportunityContextType } from "./context";

export const useSimilarOpportunity = (): SimilarOpportunityContextType => {
    const [similarOpportunities, setSimilarOpportunities] = useStoreState(SimilarOpportunityStore, "similarOpportunities");
    const [loading, setLoading] = useStoreState(SimilarOpportunityStore, "loading");
    const [error, setError] = useStoreState(SimilarOpportunityStore, "error");
    const loadSimilarOpportunities = (naicsCode: number) => {
        const params = {
            naicsCode
        }
        const paramStr = encode(params)
        setLoading(true)
        fetchData(`/gsa/similar-opportunities?${paramStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setSimilarOpportunities(result.data.opportunitiesData)
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        similarOpportunities,
        loading,
        error,
        loadSimilarOpportunities
    }
}


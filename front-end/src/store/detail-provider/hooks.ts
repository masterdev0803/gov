import { DetailContextType } from "./context";
import { useStoreState } from "zustand-x";
import { DetailStore } from "./store";
import { fetchData } from "@/api/axiosInstance";

export const useDetail = (): DetailContextType => {
    const [opportunity, setOpportunity] = useStoreState(DetailStore, "opportunity")
    const [loading, setLoading] = useStoreState(DetailStore, "loading")
    const [error, setError] = useStoreState(DetailStore, "error")
    const loadOpportunity = (id: string) => {
        const url = `/gsa/search/${id}`
        setLoading(true)
        fetchData(url).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                if (result.data.totalRecords > 0) {
                    setOpportunity(result.data.opportunitiesData[0])
                }
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }

    return {
        opportunity,
        loading,
        error,
        loadOpportunity
    }
}
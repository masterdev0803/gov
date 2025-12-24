import { TopContractorsContextType } from "./context"
import { fetchData } from "@/api/axiosInstance"
import { useStoreState } from "zustand-x"
import { TopContractorsStore } from "./store"

export const useTopContractors = (): TopContractorsContextType => {
    const [topContractors, setTopcontractors] = useStoreState(TopContractorsStore, "topContractors")
    const [loading, setLoading] = useStoreState(TopContractorsStore, "loading")
    const [error, setError] = useStoreState(TopContractorsStore, "error")
    const loadTopContractors = () => {
        setLoading(true)
        fetchData("/gsa/top-contractors").then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                const data = result.data;
                setTopcontractors(data)
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        topContractors,
        loading,
        error,
        loadTopContractors
    }
}
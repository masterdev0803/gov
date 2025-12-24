import { fetchData } from "@/api/axiosInstance";
import { PastPerformanceBenchmarksContextType } from "./context";
import { encode } from "querystring";
import { useStoreState } from "zustand-x";
import { PastPerformanceBenchmarksStore } from "./store";

export const usePastPerformanceBenchmarks = (): PastPerformanceBenchmarksContextType => {
    const [pastPerformanceBenchmarks, setPastPerformanceBenchmarks] = useStoreState(PastPerformanceBenchmarksStore, "pastPerformanceBenchmarks")
    const [loading, setLoading] = useStoreState(PastPerformanceBenchmarksStore, "loading")
    const [error, setError] = useStoreState(PastPerformanceBenchmarksStore, "error")
    const loadPastPerformanceBenchmarks = (naicsCodes: number[]) => {
        setLoading(true);
        const params = {
            naicsCodes
        }
        const paramStr = encode(params)
        fetchData(`/gsa/past-performance-benchmarks?${paramStr}`)
            .then((result) => {
                if (result.err) {
                    setError(result.err)
                } else {
                    setPastPerformanceBenchmarks(result.data)
                }
            })
            .catch(err => {
                setError(err)
            }).finally(() => {
                setLoading(false)
            })
    }
    return {
        pastPerformanceBenchmarks,
        loading,
        error,
        loadPastPerformanceBenchmarks
    }
}
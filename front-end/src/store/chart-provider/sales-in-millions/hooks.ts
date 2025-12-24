import { fetchData } from "@/api/axiosInstance";
import { encode } from "querystring";
import { useStoreState } from "zustand-x";
import { SalesInMillionsStore } from "./store";
import { SalesInMillionsContextType } from "./context";

export const useSalesInMillions = (): SalesInMillionsContextType => {
    const [salesInMillions, setSalesInMillions] = useStoreState(SalesInMillionsStore, "salesInMillions")
    const [loading, setLoading] = useStoreState(SalesInMillionsStore, "loading")
    const [error, setError] = useStoreState(SalesInMillionsStore, "error")
    const loadSalesInMillions = (naicsCodes: number[]) => {
        const params = {
            naicsCodes
        }
        const paramStr = encode(params)
        setLoading(true)
        fetchData(`/gsa/sales-in-millions?${paramStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setSalesInMillions({
                    naicsCodes,
                    salesInMillions: result.data
                })
            }
        }).catch((err) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        salesInMillions,
        loading,
        error,
        loadSalesInMillions
    }
}
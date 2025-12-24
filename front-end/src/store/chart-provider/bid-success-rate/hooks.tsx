import { BidSuccessRateContextType } from "./context"
import { fetchData } from "@/api/axiosInstance"
import { encode } from "querystring"
import { useStoreState } from "zustand-x"
import { BidSuccessRateStore } from "./store"

export const useBidSuccessRate = (): BidSuccessRateContextType => {
    const [bidSuccessRate, setBidSuccessRate] = useStoreState(BidSuccessRateStore, "bidSuccessRate")
    const [loading, setLoading] = useStoreState(BidSuccessRateStore, "loading")
    const [error, setError] = useStoreState(BidSuccessRateStore, "error")
    const loadBidSuccessRate = (naicsCodes: number[]) => {
        const params = {
            naicsCodes
        }
        const paramStr = encode(params)
        setLoading(true)
        fetchData(`/gsa/bid-success-rate?${paramStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setBidSuccessRate({
                    naicsCodes,
                    bidSuccessRate: result.data
                })
            }
        }).catch((err) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        bidSuccessRate,
        loading,
        error,
        loadBidSuccessRate
    }
}
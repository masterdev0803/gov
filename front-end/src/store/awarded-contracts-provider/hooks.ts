import { fetchData } from "@/api/axiosInstance"
import { useStoreState } from "zustand-x"
import { AwardedContractsStore } from "./store"
import { encode } from "querystring"
import { AwardedContractsContextType } from "./context"

export const useAwardedContracts = (): AwardedContractsContextType => {
    const [awardedContracts, setAwardedContracts] = useStoreState(AwardedContractsStore, "awardedContracts")
    const [loading, setLoading] = useStoreState(AwardedContractsStore, "loading")
    const [error, setError] = useStoreState(AwardedContractsStore, "error")
    const loadAwardedContracts = (naicsCodes: number[]) => {
        const params = {
            naicsCodes
        }
        const paramStr = encode(params)
        setLoading(true)
        fetchData(`/gsa/awarded-contracts?${paramStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setAwardedContracts(result.data)
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        awardedContracts,
        loading,
        error,
        loadAwardedContracts
    }
}
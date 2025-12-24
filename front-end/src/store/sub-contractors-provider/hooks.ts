import { SubContractorsContextType } from "./context"
import { fetchData } from "@/api/axiosInstance"
import { encode } from "querystring"
import { useStoreState } from "zustand-x"
import { SubContractorsStore } from "./store"

export const useSubContractors = (): SubContractorsContextType => {
    const [subContractors, setSubContractors] = useStoreState(SubContractorsStore, "subContractors")
    const [loading, setLoading] = useStoreState(SubContractorsStore, "loading")
    const [error, setError] = useStoreState(SubContractorsStore, "error")
    const loadSubContractors = (naicsCodes: number[]) => {
        setLoading(true)
        const params = {
            naicsCodes
        }
        const paramsStr = encode(params)
        fetchData(`/gsa/sub-contractors?${paramsStr}`).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setSubContractors(result.data)
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        subContractors,
        loading,
        error,
        loadSubContractors
    }
}
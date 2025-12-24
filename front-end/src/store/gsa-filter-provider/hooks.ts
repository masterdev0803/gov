import { GSAFilterContextType } from "./context";
import { Query } from "@/lib/gsa/type";
import { fetchData } from "@/api/axiosInstance";
import { encode } from "querystring";
import { useStoreState } from "zustand-x";
import { GSAFilterStore } from "./store";

export const useGSAFilter = (): GSAFilterContextType => {
    const [gsaData, setGSAData] = useStoreState(GSAFilterStore, "gsaData")
    const [query, setQuery] = useStoreState(GSAFilterStore, "query")
    const [loading, setLoading] = useStoreState(GSAFilterStore, "loading")
    const [error, setError] = useStoreState(GSAFilterStore, "error")
    const loadGSAFilter = (query: Query) => {
        setQuery(query)
        setLoading(true)
        const query_str = encode(query)
        const url = `/gsa/search?${query_str}`
        fetchData(url).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                const data = result.data;
                if (data.opportunitiesData) {
                    setGSAData(data)
                } else {
                    setError(data.message)
                }
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        query,
        gsaData,
        loading,
        error,
        loadGSAFilter,
    }
}
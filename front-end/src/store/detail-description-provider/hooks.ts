import { DetailDescriptionContextType } from "./context";
import { useStoreState } from "zustand-x";
import { DetailDescriptionStore } from "./store";
import { fetchData } from "@/api/axiosInstance";
import { encode } from "querystring";

export const useDetailDescription = (): DetailDescriptionContextType => {
    const [description, setDescription] = useStoreState(DetailDescriptionStore, "description")
    const [loading, setLoading] = useStoreState(DetailDescriptionStore, "loading")
    const [error, setError] = useStoreState(DetailDescriptionStore, "error")
    const loadDescription = (link: string) => {
        setLoading(true)
        const query = {
            link
        }
        const query_str = encode(query)
        const url = `/gsa/search/description?${query_str}`
        fetchData(url).then((result) => {
            if (result.err) {
                setError(result.err)
            } else {
                setDescription({
                    url: link,
                    description: result.data
                })
            }
        }).catch((err) => {
            setError(err)
        }).finally(() => {
            setLoading(false)
        })
    }
    return {
        description,
        loading,
        error,
        loadDescription
    }
}
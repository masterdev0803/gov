import { SavedOpportunityContextType } from "./context";
import { createOpportunity, deleteOpportunity, getOpportunity } from "@/model/saved_opportunity/model";
import { useStoreState } from "zustand-x";
import { OpportunityStore } from "./store";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useSavedOpportunity = (): SavedOpportunityContextType => {
    const [opportunity, setOpportunity] = useStoreState(OpportunityStore, "opportunity")
    const [loading, setLoading] = useStoreState(OpportunityStore, "loading")
    const [error, setError] = useStoreState(OpportunityStore, "error")
    const { t } = useTranslation();

    const createOpportunityData = (data: any) => {
        setLoading(true)
        createOpportunity(data).then((result: any) => {
            if (result.warnning) {
                toast.error(t(result.warnning))
            }
            if (result.data) {
                setOpportunity(result.data.data)
                toast.success(t('saved_opportunity_successfully'))
            }
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    const deleteOpportunityData = (data: any) => {
        setLoading(true)
        deleteOpportunity(data).then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                getOpportunity().then((result: any) => {
                    if (result.err) {
                        setError(result.err)
                    } else {
                        setOpportunity(result.data.data)
                    }
                }).catch((err: any) => {
                    setError(err.message || "Something went wrong")
                }).finally(() => {
                    setLoading(false)
                })
            }
        }).catch((err: any) => {
            setError(err.message || "Somethig went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    const getOpportunityData = () => {
        setLoading(true)
        getOpportunity().then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                setOpportunity(result.data.data)
            }
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    return {
        opportunity,
        loading,
        error,
        createOpportunityData,
        deleteOpportunityData,
        getOpportunityData
    }
}
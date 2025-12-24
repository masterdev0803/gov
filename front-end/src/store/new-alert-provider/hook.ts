import { NewAlertContextType } from "./context";
import { getNewAlert, updateNewAlert, deleteNewAlert } from "@/model/new-alert/model";
import { useStoreState } from "zustand-x";
import { NewAlertStore } from "./store";

export const useNewAlert = (): NewAlertContextType => {
    const [newAlert, setNewAlert] = useStoreState(NewAlertStore, "newAlert")
    const [loading, setLoading] = useStoreState(NewAlertStore, "loading")
    const [error, setError] = useStoreState(NewAlertStore, "error")

    const getNewAlertData = async (data: any) => {
        setLoading(true);
        getNewAlert(data).then(async (result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                setNewAlert(result.data.data)
            }
        }).catch((err: any) => {
            setError(err);
        }).finally(() => {
            setLoading(false);
        })
    }

    const updateNewAlertData = async (id: any, data: any) => {
        setLoading(true);
        updateNewAlert(id, data).then(async (result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                setNewAlert(result.data.data)
            }
        }).catch((err: any) => {
            setError(err);
        }).finally(() => {
            setLoading(false);
        })
    }

    const deleteNewAlertData = (data: any) => {
        setLoading(true)
        deleteNewAlert(data).then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                getNewAlert().then((result: any) => {
                    if (result.err) {
                        setError(result.err)
                    } else {
                        setNewAlert(result.data.data)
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

    return {
        newAlert,
        loading,
        error,
        getNewAlertData,
        updateNewAlertData,
        deleteNewAlertData
    }
}

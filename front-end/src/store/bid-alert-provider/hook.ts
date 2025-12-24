import { BidAlertContextType } from "./context";
import { createBidAlert, updateBidAlert, deleteBidAlert, getBidAlert } from "@/model/bid-alert/model";
import { useStoreState } from "zustand-x";
import { BidAlertStore } from "./store";

export const useBidAlert = (): BidAlertContextType => {
    const [bidAlert, setBidAlert] = useStoreState(BidAlertStore, "bidAlert")
    const [loading, setLoading] = useStoreState(BidAlertStore, "loading")
    const [error, setError] = useStoreState(BidAlertStore, "error")

    const createBidAlertData = (data: any) => {
        setLoading(true)
        createBidAlert(data).then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                setBidAlert(result.data.data)
            }
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    const updateBidAlertData = (data: any, callback?: (result: any) => void) => {
        setLoading(true)
        updateBidAlert(data.id, data.active).then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                getBidAlert().then((result: any) => {
                    if (result.err) {
                        setError(result.err)
                    } else {
                        setBidAlert(result.data.data)
                    }
                }).catch((err: any) => {
                    setError(err.message || "Something went wrong")
                }).finally(() => {
                    setLoading(false)
                })
            }
            if (callback) {
                callback(result)
            }
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    const deleteBidAlertData = (data: any) => {
        setLoading(true)
        deleteBidAlert(data).then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                getBidAlert().then((result: any) => {
                    if (result.err) {
                        setError(result.err)
                    } else {
                        setBidAlert(result.data.data)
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

    const getBidAlertData = () => {
        setLoading(true)
        getBidAlert().then((result: any) => {
            if (result.err) {
                setError(result.err)
            } else {
                setBidAlert(result.data.data)
            }
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    return {
        bidAlert,
        loading,
        error,
        createBidAlertData,
        updateBidAlertData,
        deleteBidAlertData,
        getBidAlertData
    }
}
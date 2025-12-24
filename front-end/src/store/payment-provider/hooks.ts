import { PaymentContextType, Plans } from "./context";
import { fetchData, postData } from "@/api/axiosInstance";
import { toast } from "react-toastify";
import { useAuth } from "@/auth/hooks";
import { useStoreState } from "zustand-x";
import { PaymentStore } from "./store";
import { useTranslation } from "react-i18next";

export const usePayment = (): PaymentContextType => {
    const { t } = useTranslation()
    const [plans, setPlans] = useStoreState(PaymentStore, "plans")
    const [loading, setLoading] = useStoreState(PaymentStore, "loading")
    const [error, setError] = useStoreState(PaymentStore, "error")
    const { auth } = useAuth()

    const createPlan = (id: string) => {
        postData(`/payments/create-plan`, { planId: id }).then(({ data, err }) => {
            if (data.error || err) {
                if (err) {
                    toast.error(err)
                } else {
                    toast.error(data.error.raw.message)
                }
            } else {
                toast.success(t("payment_plan_created_successfully"))
            }
        })
    }

    const loadPlans = () => {
        if (auth) {
            setLoading(true)
            fetchData<Plans>(`/payments/plan-list`).then(({ data, err }) => {
                if (err) {
                    setError(error)
                } else {
                    if (data) {
                        setPlans(data)
                    }
                }
            }).catch((err) => {
                setError(err)
            }).finally(() => {
                setLoading(false)
            })
        }
    }

    const fetchStripeSecret = async (planId: string): Promise<any> => {
        try {
            setLoading(true);
            const response = await postData<{ clientSecret: string }>(
                "/payments/create-checkout-session",
                { planId }
            );

            if (!response?.data?.data?.clientSecret) {
                setError('Invalid response from server: missing clientSecret')
            } else {
                return response.data.data.clientSecret;
            }
        } catch (err) {
            setError('Failed to initialize payment. Please try again later.');
            throw err; // Important: re-throw so Stripe knows the request failed
        } finally {
            setLoading(false);
        }
    }

    return {
        plans,
        loading,
        error,
        createPlan,
        loadPlans,
        fetchStripeSecret
    }
}
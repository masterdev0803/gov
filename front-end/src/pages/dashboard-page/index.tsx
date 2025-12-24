import { useNavigate } from "react-router-dom";
import { useAuth } from "@/auth/hooks";
import { usePayment } from "@/store/payment-provider/hooks";
import { useEffect } from "react";

export const DashboardPage = () => {

    const { auth } = useAuth()
    const navigate = useNavigate()
    const { plans, loading, loadPlans } = usePayment()
    useEffect(() => {
        if (!auth) {
            navigate("/")
        } else {
            navigate("/dashboard/price-plan/plan-selection")
        }
    })
    useEffect(() => {
        if (auth && !loading && !plans) {
            loadPlans()
        }
    })
    return (
        <>
        </>
    )
}
export default DashboardPage;
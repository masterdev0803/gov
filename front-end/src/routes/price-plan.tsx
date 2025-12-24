import PricePlanLayout from "@/layouts/price-plan-layout";
import { Outlet, RouteObject } from "react-router-dom";

export const PricePlanRoutes: RouteObject = {
    path: "price-plan",
    element: (
        <PricePlanLayout>
            <Outlet />
        </PricePlanLayout>
    ),
    children: [
        {
            path: "plan-selection",
            lazy: async () => {
                const { PriceSelection } = await import("@/pages/dashboard-page/price-plan-page/plan-selection")
                return {
                    Component: PriceSelection
                }
            }
        },
        {
            path: "payment-selection/:id",
            lazy: async () => {
                const { PaymentSelection } = await import("@/pages/dashboard-page/price-plan-page/payment-selection")
                return {
                    Component: PaymentSelection
                }
            }
        },
        {
            path: "checkout",
            lazy: async () => {
                const { CheckoutPage } = await import("@/pages/dashboard-page/price-plan-page/checkout")
                return {
                    Component: CheckoutPage
                }
            }
        }
    ]
}

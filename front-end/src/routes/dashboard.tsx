import DashboardLayout from "@/layouts/dashboard-layout";
import { Outlet, RouteObject } from "react-router-dom";
import { companyProfileRoutes } from "./company-profile";
import { PricePlanRoutes } from "./price-plan"

export const dashboardRoutes: RouteObject = {
    path: "dashboard",
    element: (
        <DashboardLayout>
            <Outlet />
        </DashboardLayout>
    ),
    children: [
        {
            index: true,
            lazy: async () => {
                const { DashboardPage } = await import("@/pages/dashboard-page")
                return {
                    Component: DashboardPage
                }
            }
        },
        {
            path: "search",
            children: [
                {
                    index: true,
                    lazy: async () => {
                        const { SearchPage } = await import("@/pages/dashboard-page/search-page")
                        return {
                            Component: SearchPage
                        }
                    }
                },
                {
                    path: ":id",
                    lazy: async () => {
                        const { DetailPage } = await import("@/pages/dashboard-page/search-page/detail-page")
                        return {
                            Component: DetailPage
                        }
                    }
                }
            ]
        },
        {
            path: "overview",
            children: [
                {
                    index: true,
                    lazy: async () => {
                        const { OverViewPage } = await import("@/pages/dashboard-page/overview-page")
                        return {
                            Component: OverViewPage
                        }
                    }
                },
                {
                    path: ":id",
                    lazy: async () => {
                        const { DetailPage } = await import("@/pages/dashboard-page/overview-page/detail-page")
                        return {
                            Component: DetailPage
                        }
                    }
                }
            ]
        },
        {
            path: "generate-proposal",
            lazy: async () => {
                const { GenerateProposalPage } = await import("@/pages/dashboard-page/generate-proposal-page")
                return {
                    Component: GenerateProposalPage
                }
            }
        },
        {
            path: "saved-opportunities",
            lazy: async () => {
                const { SavedOpportunitiesPage } = await import("@/pages/dashboard-page/saved-opportunities-page")
                return {
                    Component: SavedOpportunitiesPage
                }
            }
        },
        {
            path: "bid-alerts",
            children: [
                {
                    path: "schedule-new-alert",
                    lazy: async () => {
                        const { ScheduleNewAlert } = await import("@/pages/dashboard-page/bid-alerts-page/schedule-new-alert")
                        return {
                            Component: ScheduleNewAlert
                        }
                    }
                },
                {
                    path: "view-new-alerts",
                    lazy: async () => {
                        const { ViewNewAlerts } = await import("@/pages/dashboard-page/bid-alerts-page/view-new-alerts")
                        return {
                            Component: ViewNewAlerts
                        }
                    }
                }
            ]
        },
        {
            path: "proposals",
            lazy: async () => {
                const { ProposalsPage } = await import("@/pages/dashboard-page/proposals-page")
                return {
                    Component: ProposalsPage
                }
            }
        },
        companyProfileRoutes,
        PricePlanRoutes
    ]
}
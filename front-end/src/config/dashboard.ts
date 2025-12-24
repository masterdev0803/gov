import { NavItemConfig } from "@/types/nav"
import { DashboardNavColor } from "@/types/settings"
import { paths } from "@/paths";

export interface DashboardConfig {
    layout: "horizontal" | "vertical",
    navColor: DashboardNavColor,
    navItems: NavItemConfig[]
}

export const dashboardConfig = {
    layout: "vertical",
    navColor: "evident",
    navItems: [
        {
            key: "dashboard",
            title: "Dashboard",
            items: [
                {
                    key: "search",
                    title: "search",
                    href: paths.dashboard.search,
                    icon: "search"
                },
                {
                    key: "overview",
                    title: "overview",
                    href: paths.dashboard.overview,
                    icon: "overview"
                },
                {
                    key: "company_profile",
                    title: "company_profile",
                    icon: "company_profile",
                    items: [
                        {
                            key: "profile_information",
                            title: "profile_information",
                            href: paths.dashboard.company_profile.profile_information,
                        },
                        {
                            key: "business_description",
                            title: "business_description",
                            href: paths.dashboard.company_profile.business_description,
                        },
                        {
                            key: "documents",
                            title: "documents",
                            href: paths.dashboard.company_profile.documents,
                        }
                    ]
                },
                {
                    key: "generate_proposal",
                    title: "generate_proposal",
                    href: paths.dashboard.generate_proposal,
                    icon: "generate_proposal"
                },
                {
                    key: "saved_opportunities",
                    title: "saved_opportunities",
                    href: paths.dashboard.saved_opportunities,
                    icon: "saved_opportunities"
                },
                {
                    key: "bid_alerts",
                    title: "bid_alerts",
                    icon: "bid_alerts",
                    items: [
                        {
                            key: "schedule_new_alert",
                            title: "schedule_new_alert",
                            href: paths.dashboard.bid_alerts.schedule_new_alert,
                        },
                        {
                            key: "view_new_alerts",
                            title: "view_new_alerts",
                            href: paths.dashboard.bid_alerts.view_new_alerts
                        }
                    ]
                },
                {
                    key: "proposals",
                    title: "proposals",
                    href: paths.dashboard.proposals,
                    icon: "proposals"
                }
            ]
        }
    ]
} satisfies DashboardConfig
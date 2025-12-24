export const paths = {
    home: "/",
    login: "/login",
    register: "/register",
    logout: "/logout",
    dashboard: {
        overview: "/dashboard/overview",
        search: "/dashboard/search",
        company_profile: {
            profile_information: "/dashboard/company-profile/profile-information",
            business_description: "/dashboard/company-profile/business-description",
            documents: "/dashboard/company-profile/documents",
        },
        generate_proposal: "/dashboard/generate-proposal",
        saved_opportunities: "/dashboard/saved-opportunities",
        bid_alerts: {
            schedule_new_alert: "/dashboard/bid-alerts/schedule-new-alert",
            view_new_alerts: "/dashboard/bid-alerts/view-new-alerts"
        },
        proposals: "/dashboard/proposals",
    },
}
export const getPlanIcon = (index: number): string => {
    switch (index) {
        case 0:
            return "startup"
        case 1:
            return "professional"
        default:
            return "enterprise"
    }
}

export const getPeriod = (interval: string): string => {
    switch (interval) {
        case "year":
            return "ye"
        case "month":
            return "mo"
        default:
            return "da"
    }
}

export const getRoles = (index: number): string[] => {
    switch (index) {
        case 0:
            return [
                "create_contracts",
                "chart_support",
                "email_alerts"
            ]
        case 1:
            return [
                "all_previous",
                "hightlights_reporting",
                "data_history",
                "unlimited_users"
            ]
        default:
            return [
                "all_previous",
                "unlimited_contacts",
                "analytics_platform",
                "public_api_access",
                "send_and_sign_unlimited_contracts"
            ]
    }
}

export const getPricePlan = (index: number): string => {
    switch (index) {
        case 0:
            return "startup"
        case 1:
            return "professional"
        default:
            return "enterprise"
    }
}

export const getPrice = (price: number): string => {
    return (price / 100).toFixed(2)
}
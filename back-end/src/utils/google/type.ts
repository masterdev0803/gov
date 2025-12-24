export interface GoogleConfig {
    googleAPIKey: string
}

export interface Period {
    close: any,
    open: any
}

export interface OpeningHours {
    open_now: boolean,
    periods: Period[],
    weekday_text: string[]
}

export interface SubContractor {
    formatted_address: string,
    international_phone_number: string,
    name: string,
    rating: number,
    user_ratings_total: number,
    opening_hours: OpeningHours,
    website: string
}
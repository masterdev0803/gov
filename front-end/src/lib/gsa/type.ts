export type FullParentPathName = {
    departmentName?: string
}


export type Query = {
    search: string,
    platform: string,
    type: string,
    due_date: string,
    elevation: number,
    sort_by: string[],
    posted_date: string,
    contract_type: string[],
    set_aside_code: string,
    naics_codes: number[],
    department_agency: string[],
    offset: number,
    limit: number
}

export interface PointOfContact {
    email: string,
    fax: string,
    fullName: string,
    phone: string,
    title: string | undefined,
    type: string
}

export interface Opportunity {
    noticeId: string,
    title: string,
    solicitationNumber: string,
    fullParentPathName: string,
    fullParentPathCode: string,
    postedDate: string,
    updatedDate: string | undefined,
    type: string,
    baseType: string,
    archiveType: string,
    archiveDate: string,
    typeOfSetAsideDescription: any,
    typeOfSetAside: any,
    responseDeadLine: any,
    naicsCode: number,
    naicsCodes: any[],
    classificationCode: string,
    active: string,
    award: any,
    pointOfContact: PointOfContact[],
    description: string,
    summaryText: string | undefined,
    organizationType: string,
    officeAddress: any,
    placeOfPerformance: any,
    additionalInfoLink: any,
    uiLink: string,
    links: any[],
    resourceLinks: any
}

export interface Link {
    rel: string,
    href: string
}

export interface SearchResult {
    totalRecords: number,
    limit: number,
    offset: number,
    opportunitiesData: Opportunity[],
    links: Link[]
}


export interface ResourceLink {
    href: string,
    fileName: string | undefined,
    lastModified: string | undefined
}
export interface PointOfContact {
    email: string,
    fax: string,
    fullName: string,
    phone: string,
    title: string | undefined,
    type: string
}

export interface DetailOpportunity {
    noticeId: string,
    title: string,
    soicitationNumber: string,
    fullParentPathName: string,
    fullParentPathCode: string,
    postedDate: string,
    updatedDate: string | undefined,
    type: string,
    baseType: string,
    archiveType: string,
    archiveDate: string,
    typeOfSetAsideDescription: any,
    typeOfSetAside: any,
    responseDeadLine: any,
    naicsCode: number,
    naicsCodes: any[],
    classificationCode: string,
    active: string,
    award: any,
    pointOfContact: PointOfContact[],
    description: string,
    summaryText: string | undefined,
    organizationType: string,
    officeAddress: any,
    placeOfPerformance: any,
    additionalInfoLink: any,
    uiLink: string,
    links: any[],
    resourceLinks: ResourceLink[]
}
export interface DetailResult {
    totalRecords: number,
    limit: number,
    offset: number,
    opportunitiesData: DetailOpportunity[],
    links: Link[]
}

export interface TopContractor {
    amount: number,
    recipient_id: any,
    name: string,
    code: any,
    uei: any,
    total_out_lays: any
}

export interface PageMetaData {
    page: number,
    next: number,
    previous: any,
    hasNext: boolean,
    hasPrevious: boolean
}

export interface TopContractors {
    category: string,
    spending_level: string,
    limit: number,
    page_metadata: PageMetaData,
    results: TopContractor[],
    message: string[]
}


export interface AwardedContract {
    internal_id: 157350553,
    'Award ID': string,
    'Recipient Name': string,
    'Recipient DUNS Number': string,
    recipient_id: string,
    'Awarding Agency': string,
    'Awarding Agency Code': string,
    'Awarding Sub Agency': string,
    'Awarding Sub Agency Code': string,
    'Funding Agency': string,
    'Funding Agency Code': string,
    'Funding Sub Agency': string,
    'Funding Sub Agency Code': string,
    'Place of Performance City Code': any,
    'Place of Performance State Code': any,
    'Place of Performance Country Code': string,
    'Place of Performance Zip5': any,
    Description: string,
    'Last Modified Date': string,
    'Base Obligation Date': string,
    prime_award_recipient_id: any,
    generated_internal_id: string,
    def_codes: any,
    'COVID-19 Obligations': any,
    'COVID-19 Outlays': any,
    'Infrastructure Obligations': any,
    'Infrastructure Outlays': any,
    'Recipient UEI': string,
    'Start Date': string,
    'End Date': string,
    'Award Amount': 3319475,
    'Total Outlays': any,
    'Contract Award Type': string,
    awarding_agency_id: 1173,
    agency_slug: string,
    summaryText: string | undefined
}

export interface PageMetaDataV2 {
    page: number,
    hasNext: boolean,
    last_recode_unique_id: number,
    last_record_sort_value: string
}
export interface AwardedContracts {
    limit: number,
    results: AwardedContract[],
    page_metadata: PageMetaDataV2,
    messages: string[]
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
export interface SalesInMillion {
    agency_name: string,
    fixed_price: number,
    cost_plus: number,
    time_materials: number,
    indefinite_delivery: number
}

export interface CompetitorAnalysis {
    company: string,
    contracts_won: number,
    total_awarded: number
}
export interface TimePeriod {
    fiscal_year: string
}
export interface BidSuccessRate {
    total_bids: number,
    awarded_bids: number,
    time_period: TimePeriod
}
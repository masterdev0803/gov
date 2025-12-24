export interface GSAConfig {
    gsaAPIKey: string
}

export interface Query {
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

export interface SearchParams {
    api_key?: string,
    ptype?: string,
    solnum?: string,
    noticeid?: string,
    title?: string,
    postedFrom: string,
    postedTo: string,
    deptname?: string,
    subtier?: string,
    state?: string,
    status?: string,
    zip?: string,
    organizationCode?: string,
    organizationName?: string,
    typeOfSetAside?: string,
    typeOfSetAsideDescription?: string,
    ncode?: string,
    ccode?: string,
    rdlto?: string,
    limit?: number,
    offset?: number,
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
    resourceLinks: any
}

export interface Link {
    rel: string,
    href: string
}

export interface ResourceLink {
    href: string,
    fileName: string | undefined,
    lastModified: string | undefined
}

export interface SearchResult {
    totalRecords: number,
    limit: number,
    offset: number,
    opportunitiesData: Opportunity[],
    links: Link[]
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

export interface PageMetaData {
    page: number,
    next: number,
    previous: any,
    hasNext: boolean,
    hasPrevious: boolean
}
import { PageMetaData } from "../gsa/type";

export interface TopContractor {
    amount: number,
    recipient_id: any,
    name: string,
    code: any,
    uei: any,
    total_out_lays: any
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
    internal_id: number,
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
    'Award Amount': number,
    'Total Outlays': any,
    'Contract Award Type': string,
    awarding_agency_id: number,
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

export interface Transaction {
    'Recipient Name': string,
    'Action Date': string,
    'Transaction Amount': number,
    'Award Type': string,
    'Awarding Agency': string,
    'Awarding Sub Agency': string,
    'Funding Agency': string,
    'Funding Sub Agency': string,
    'Issued Date': string,
    'Loan Value': number,
    'Subsidy Cost': number,
    Mod: string,
    'Award ID': string,
    awarding_agency_id: number,
    internal_id: number,
    generated_internal_id: string,
    'Last Date to Order': any,
    def_codes: any,
    'Transaction Description': 'COVID-19 VENTILATORS',
    'Action Type': any,
    'Recipient UEI': string,
    awarding_agency_slug: string,
    funding_agency_slug: string
}


export interface Transactions {
    limit: number,
    results: Transaction[],
    page_metadata: PageMetaData,
    messages: string[]
}

export interface Agency {
    agency_id: number,
    toptier_code: string,
    abbreviation: string,
    agency_name: string,
    congressional_justification_url: string,
    active_fy: string,
    active_fq: string,
    outlay_amount: number,
    obligated_amount: number,
    budget_authority_amount: number,
    current_total_budget_authority_amount: number,
    percentage_of_total_budget_authority: number,
    agency_slug: string
}

export interface SalesInMillion {
    agency_name: string,
    fixed_price: number,
    cost_plus: number,
    time_materials: number,
    indefinite_delivery: number
}

export interface CodeAmount {
    code: string,
    amount: number
}

export interface TransactionData {
    idv_type_description: any,
    type_of_idc_description: any,
    referenced_idv_agency_iden: any,
    referenced_idv_agency_desc: any,
    solicitation_identifier: string,
    solicitation_procedures: string,
    number_of_offers_received: string,
    extent_competed: string,
    type_set_aside: string,
    type_set_aside_description: string,
    evaluated_preference: string,
    fed_biz_opps: string,
    fed_biz_opps_description: string,
    small_business_competitive: false,
    product_or_service_code: string,
    naics: string,
    naics_description: string,
    sea_transportation: any,
    clinger_cohen_act_planning: string,
    labor_standards: string,
    cost_or_pricing_data: any,
    domestic_or_foreign_entity: string,
    foreign_funding: string,
    major_program: any,
    program_acronym: any,
    subcontracting_plan: string,
    multi_year_contract: any,
    consolidated_contract: string,
    type_of_contract_pricing: string,
    national_interest_action: string,
    multiple_or_single_award_description: any,
    solicitation_procedures_description: string,
    extent_competed_description: string,
    other_than_full_and_open: any,
    other_than_full_and_open_description: any,
    commercial_item_acquisition: string,
    commercial_item_acquisition_description: string,
    commercial_item_test_program: string,
    commercial_item_test_program_description: string,
    evaluated_preference_description: string,
    fair_opportunity_limited: any,
    fair_opportunity_limited_description: any,
    product_or_service_description: string,
    dod_claimant_program: any,
    dod_claimant_program_description: any,
    dod_acquisition_program: any,
    dod_acquisition_program_description: any,
    information_technology_commercial_item_category: any,
    information_technology_commercial_item_category_description: any,
    sea_transportation_description: any,
    clinger_cohen_act_planning_description: string,
    construction_wage_rate: string,
    construction_wage_rate_description: string,
    labor_standards_description: string,
    materials_supplies: string,
    materials_supplies_description: string,
    cost_or_pricing_data_description: any,
    domestic_or_foreign_entity_description: string,
    foreign_funding_description: string,
    interagency_contracting_authority: string,
    interagency_contracting_authority_description: string,
    price_evaluation_adjustment: any,
    subcontracting_plan_description: string,
    multi_year_contract_description: any,
    purchase_card_as_payment_method: string,
    purchase_card_as_payment_method_description: string,
    consolidated_contract_description: string,
    type_of_contract_pricing_description: string,
    national_interest_action_description: string
}

export interface AgencyData {
    id: number,
    has_agency_page: true,
    toptier_agency: {
        name: string,
        code: string,
        abbreviation: string,
        slug: string
    },
    subtier_agency: {
        name: string,
        code: string,
        abbreviation: string
    },
    office_agency_name: string
}

export interface PeriodOfPerformance {
    start_date: string,
    end_date: string,
    last_modified_date: string,
    potential_end_date: string
}

export interface Recipient {
    recipient_hash: string,
    recipient_name: string,
    recipient_uei: string,
    recipient_unique_id: any,
    parent_recipient_hash: string,
    parent_recipient_name: string,
    parent_recipient_uei: string,
    parent_recipient_unique_id: any,
    business_categories: string[],
    location: {
        location_country_code: string,
        country_name: string,
        state_code: string,
        state_name: string,
        city_name: string,
        county_code: string,
        county_name: string,
        address_line1: string,
        address_line2: any,
        address_line3: any,
        congressional_code: string,
        zip4: string,
        zip5: string,
        foreign_postal_code: any,
        foreign_province: any
    }
}

export interface NameAmount {
    name: string,
    amount: number
}

export interface PlaceOfPerformance {
    location_country_code: string,
    country_name: string,
    county_code: string,
    county_name: string,
    city_name: string,
    state_code: string,
    state_name: string,
    congressional_code: string,
    zip4: string,
    zip5: string,
    address_line1: any,
    address_line2: any,
    address_line3: any,
    foreign_province: any,
    foreign_postal_code: any
}

export interface PSCHierarchy {
    toptier_code: {
        code: string,
        description: string
    },
    midtier_code: {
        code: string,
        description: string
    },
    subtier_code: {},
    base_code: {
        code: string,
        description: string
    }
}

export interface NaicsHierarchy {
    toptier_code: {
        code: string,
        description: string
    },
    midtier_code: {
        code: string,
        description: string
    },
    base_code: {
        code: string,
        description: string
    }
}

export interface ExecutiveDetails {
    officers: NameAmount[]
}
export interface DetailAwardData {
    id: number,
    generated_unique_award_id: string,
    piid: string,
    category: string,
    type: string,
    type_description: string,
    description: string,
    total_obligation: number,
    subaward_count: number,
    total_subaward_amount: number,
    date_signed: string,
    base_exercised_options: number,
    base_and_all_options: number,
    total_account_outlay: number,
    total_account_obligation: number,
    account_outlays_by_defc: CodeAmount[],
    account_obligations_by_defc: CodeAmount[],
    parent_award: any,
    latest_transaction_contract_data: TransactionData,
    funding_agency: AgencyData,
    awarding_agency: AgencyData,
    period_of_performance: PeriodOfPerformance,
    recipient: Recipient,
    executive_details: ExecutiveDetails,
    place_of_performance: PlaceOfPerformance,
    psc_hierarchy: PSCHierarchy,
    naics_hierarchy: NaicsHierarchy,
    total_outlay: number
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
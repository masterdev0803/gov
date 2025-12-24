import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "due_date",
        label: "due_date",
        type: UITypes.ONE_SELECT_BTN,
        options: [
            {
                value: "active_only",
                label: "active_only"
            },
            {
                value: "next_30_days",
                label: "next_30_days"
            },
            {
                value: "next_3_months",
                label: "next_3_months"
            },
            {
                value: "next_12_months",
                label: "next_12_months"
            },
            {
                value: "custom_date",
                label: "custom_date"
            }
        ]
    },
    {
        name: "posted_date",
        label: "posted_date",
        type: UITypes.ONE_SELECT_BTN,
        options: [
            {
                value: "past_day",
                label: "past_day"
            },
            {
                value: "past_week",
                label: "past_week"
            },
            {
                value: "past_month",
                label: "past_month"
            },
            {
                value: "past_year",
                label: "past_year"
            },
            {
                value: "custom_date",
                label: "custom_date"
            }
        ]
    },
    {
        name: "contract_type",
        label: "contract_type",
        type: UITypes.MULTI_CONTAINED_SELEECT_BTN,
        options: [
            {
                value: "u",
                label: "justification"
            },
            {
                value: "p",
                label: "pre_solicitation"
            },
            {
                value: "a",
                label: "award_notice"
            },
            {
                value: "r",
                label: "sources_sought"
            },
            {
                value: "s",
                label: "special_notice"
            },
            {
                value: "o",
                label: "solicitation"
            },
            {
                value: "g",
                label: "sale_of_surplus_property"
            },
            {
                value: "k",
                label: "combined_synopsis_solicitation"
            },
            {
                value: "i",
                label: "intent_to_bundle_requirements"
            }
        ]
    },
    {
        name: "set_aside_code",
        label: "set_aside_code",
        type: UITypes.SEARCH_AUTO_TEXTFIELD,
        multiple: false,
        placeholder: "EX: HUBZone",
        options: [
            {
                value: "SBA",
                label: "total_small_business_set_aside"
            },
            {
                value: "SBP",
                label: "partial_small_business_set_aside"
            },
            {
                value: "8A",
                label: "_8_a_set_aside"
            },
            {
                value: "8AN",
                label: "_8_a_sole_source"
            },
            {
                value: "HZC",
                label: "historically_underutillized_business_set_aside"
            },
            {
                value: "HZS",
                label: "historically_underutillized_business_sole_source"
            },
            {
                value: "SDVOSBC",
                label: "service_disabled_veteran_owned_small_business_set_aside"
            },
            {
                value: "SDVOSBS",
                label: "service_disabled_veteran_owned_small_business_sole_source"
            },
            {
                value: "WOSB",
                label: "women_owned_small_business_program_set_aside"
            },
            {
                value: "WOSBSS",
                label: "women_owned_small_business_program_sole_source"
            },
            {
                value: "EDWOSB",
                label: "economically_disadvantaged_wosb_program_set_aside"
            },
            {
                value: "EDWOSBSS",
                label: "economically_disadvantaged_wosb_program_sole_source"
            },
            {
                value: "LAS",
                label: "locale_area_set_aside"
            },
            {
                value: "IEE",
                label: "indian_economic_enterprise_set_aside"
            },
            {
                value: "ISBEE",
                label: "indian_small_business_economic_enterprise_set_aside"
            },
            {
                value: "BICiv",
                label: "buy_indian_set_aside"
            },
            {
                value: "VSA",
                label: "veteran_owned_small_business_set_aside"
            },
            {
                value: "VSS",
                label: "veteran_owned_small_business_sole_source"
            }
        ]
    },
    {
        name: "naics_codes",
        label: "naics_codes",
        type: UITypes.SEARCH_AUTO_TEXTFIELD,
        multiple: true,
        placeholder: "enter_valid_naics_code",
        options: [
            {
                value: 54111,
                label: "54111",
            },
            {
                value: 56871,
                label: "56871"
            }
        ]
    },
    {
        name: "department_agency",
        label: "department_agency",
        type: UITypes.AUTO_TEXTFIELD,
        placeholder: "Ex: HUBZone",
        options: [
        ]
    }
]
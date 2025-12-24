import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "search",
        type: UITypes.TEXTFIELD,
        label: "search",
        placeholder: "enter_keywords_or_naics"
    },
    {
        name: "platform",
        type: UITypes.SELECT,
        label: "platform",
        options: [
            {
                value: "federal",
                label: "federal"
            },
            {
                value: "state",
                label: "state"
            },
            {
                value: "local",
                label: "local"
            }
        ]
    },
    {
        name: "type",
        type: UITypes.SELECT,
        label: "type",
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
        name: "due_date",
        type: UITypes.SELECT,
        label: "due_date",
        options: [
            {
                value: "All",
                Label: "All"
            },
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
                value: "custom_date_range",
                label: "custom_date_range"
            }
        ]
    }
]
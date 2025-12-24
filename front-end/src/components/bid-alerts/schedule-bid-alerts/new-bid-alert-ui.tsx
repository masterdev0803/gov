import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "search_query",
        type: UITypes.TEXTFIELD,
        label: "Search Query",
        comment: "The search query you will be notified about.",
        placeholder: `e.g. "Renovation in Houston, Trucking Contracts, etc."`
    },
    {
        name: "frequency",
        type: UITypes.SELECT,
        label: "Frequency",
        options: [
            {
                label: "realtime",
                value: "realtime"
            },
            {
                value: "daily_digest",
                label: "daily_digest"
            },
            {
                value: "weekly_digest",
                label: "weekly_digest"
            },
            {
                value: "manual_only",
                label: "manual_only"
            }
        ],
        comment: "Select how often you want to receive notifications"
    },
    {
        name: "notice_type",
        label: "Notices Types",
        type: UITypes.SELECT,
        options: [
            {
                value: "justification",
                label: "justification"
            },
            {
                value: "pre_solicitation",
                label: "pre_solicitation"
            },
            {
                value: "award_notice",
                label: "award_notice"
            },
            {
                value: "sources_sought",
                label: "sources_sought"
            },
            {
                value: "special_notice",
                label: "special_notice"
            },
            {
                value: "solicitation",
                label: "solicitation"
            },
            {
                value: "sale_of_surplus_property",
                label: "sale_of_surplus_property"
            },
            {
                value: "combined_synopsis_solicitation",
                label: "combined_synopsis_solicitation"
            },
            {
                value: "intent_to_bundle_requirements",
                label: "intent_to_bundle_requirements"
            }
        ],
        comment: "Select the notice type you want to receive notifications for."
    },
]
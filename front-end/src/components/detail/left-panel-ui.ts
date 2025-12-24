import { UITypes } from "../core/ui-types";

export const UI = [
    {
        name: "top_tabs",
        type: UITypes.TAB,
        options: [
            {
                value: 0,
                label: "smart_summary"
            },
            {
                value: 1,
                label: "description"
            },
            {
                value: 2,
                label: "insights"
            }
        ]
    },
    {
        name: "bottom_tabs",
        type: UITypes.TAB,
        options: [
            {
                value: 0,
                label: "top_contractors"
            },
            {
                value: 1,
                label: "similar_opportunities"
            },
            {
                value: 2,
                label: "awarded_contracts"
            },
            {
                value: 3,
                label: "sub_contractors"
            }
        ]
    }
]
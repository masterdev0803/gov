import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "elevation",
        type: UITypes.TAB,
        options: [
            {
                value: 0,
                label: "new"
            },
            {
                value: 1,
                label: "updated"
            },
            {
                value: 2,
                label: "starred"
            }
        ]
    },
    {
        name: "sort_by",
        type: UITypes.MULTI_SELECT_BTN,
        options: [
            {
                value: "sort_by_relevance",
                label: "sort_by_relevance"
            },
            {
                value: "sort_by_date_posted",
                label: "sort_by_date_posted"
            },
            {
                value: "sort_by_department",
                label: "sort_by_department"
            }
        ]
    }
]
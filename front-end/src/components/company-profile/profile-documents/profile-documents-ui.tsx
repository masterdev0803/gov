import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "uploadFile",
        type: UITypes.FILEUPLOAD,
        label: "upload_file",
        placeholder: "click_or_drag_to_upload_your_file",
    },
    {
        name: "documentType",
        type: UITypes.SELECT,
        label: "select_document_type",
        options: [
            {
                label: "capability_statement",
                value: "capability_statement"
            },
            {
                label: "marketing_materials",
                value: "marketing_materials"
            },
            {
                label: "certification_registration",
                value: "certification_registration"
            },
            {
                label: "past_performance",
                value: "past_performance"
            },
            {
                label: "financial_insurance_doc",
                value: "financial_insurance_doc"
            },
            {
                label: "organizational_legal",
                value: "organizational_legal"
            },
            {
                label: "proposal_response",
                value: "proposal_response"
            },
            {
                label: "policie_compliance",
                value: "policie_compliance"
            }
        ]
    }
]
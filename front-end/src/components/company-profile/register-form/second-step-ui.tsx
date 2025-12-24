import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "website",
        type: UITypes.TEXTFIELD_BUTTON,
        label: "website",
        description: "provide_your_website_for_the_business_description_and_naics_codes_to_be_auto_generated_by_our_ai",
        action_name: "generate_description_and_naics",
        action_label: "generate_description_and_naics"
    }, {
        name: "description",
        type: UITypes.TEXTAREA,
        label: "business_description",
        description: "the_company_address_to_use_when_responding_to_solicitations"
    }, {
        name: "naics_codes",
        type: UITypes.TEXTFIELD,
        label: "naics_codes",
        description: "enter_naics_codes_seperated_by_commans"
    }
]
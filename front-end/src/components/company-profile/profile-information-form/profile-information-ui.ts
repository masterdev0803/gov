import { UITypes } from "@/components/core/ui-types";

export const UI = [
    {
        name: "company_name",
        type: UITypes.TEXTFIELD,
        label: "company_name",
        description: "the_company_name_use_when_responding_to_solicitations"
    }, {
        name: "company_address",
        type: UITypes.TEXTFIELD,
        label: "company_address",
        description: "the_company_address_to_use_when_responding_to_solicitations"
    }, {
        name: "region",
        type: UITypes.TEXTFIELD,
        label: "region",
        description: "please_list_the_locations_where_your_business_operates"
    }, {
        name: "uei",
        type: UITypes.TEXTFIELD,
        label: "uei",
        description: "enter_your_business_unique_entity_identifier"
    }, {
        name: "cage_code",
        type: UITypes.TEXTFIELD,
        label: "cage_code",
        description: "enter_your_businesses_cage"
    }
]
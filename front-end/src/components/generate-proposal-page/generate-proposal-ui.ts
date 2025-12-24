import { UITypes } from "@/components/core/ui-types";
import CountryList from 'country-list-with-dial-code-and-flag';

const countryOptions = CountryList.getAll().map(country => ({
    value: country.code,
    label: `${country.flag} ${country.name} (${country.dialCode})`,
    rawData: country
}));

export const UI = [
    {
        name: "avatar_id",
        type: UITypes.AVATARUPLOAD,
        accept: "image/*"
    }, {
        name: "full_name",
        type: UITypes.TEXTFIELD,
        label: "Full Name",
        required: true
    },
    {
        name: "email",
        type: UITypes.TEXTFIELD,
        label: "Email",
        placeholder: "user@example.com",
        validation: {
            pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
            }
        }
    }, {
        type: UITypes.ROW_LAYOUT,
        fields: [
            {
                name: "country",
                type: UITypes.REACT_SELECT,
                label: "Country",
                options: countryOptions, // Make sure to pass the options
                width: "25%",
                isSearchable: true,
                placeholder: "Select a country"
            },
            {
                name: "phone_number",
                type: UITypes.TEXTFIELD,
                label: "Phone Number",
                width: "73.5%"
            }
        ]
    }, {
        name: "title",
        type: UITypes.TEXTFIELD,
        label: "title",
        placeholder: "Ceo"
    }, {
        name: "company",
        type: UITypes.TEXTFIELD,
        label: "company",
        placeholder: "Company"
    }, {
        name: "department",
        type: UITypes.TEXTFIELD,
        label: "Department",
        placeholder: "e.g Sales"
    }
];
import { createStore } from "zustand-x";
import { CompanyProfileBasicContextType } from "./context";

export const CompanyProfileStore = createStore<CompanyProfileBasicContextType>(
    {
        companyProfile: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "companyProfile",
        persist: false
    }
)
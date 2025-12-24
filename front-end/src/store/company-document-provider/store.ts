import { createStore } from "zustand-x";
import { CompanyProfileDocumentBasicContextType } from "./context";

export const CompanyProfileDocumentStore = createStore<CompanyProfileDocumentBasicContextType>(
    {
        companyProfileDocument: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "companyProfileDocument",
        persist: false
    }
)
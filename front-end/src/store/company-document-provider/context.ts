import { createContext } from "react";
import { ProfileDocumentData } from "@/model/profile_document/schema";
import { BasicContextType } from "../base-context-type";

export interface CompanyProfileDocumentBasicContextType extends BasicContextType {
    companyProfileDocument: ProfileDocumentData[][] | undefined,
}

export interface CompanyProfileDocumentContextType extends CompanyProfileDocumentBasicContextType {
    createCompanyProfileDocument: (auth: ProfileDocumentData) => void,
    getCompanyProfileDocument: () => void,
    deleteCompanyProfileDocument: (documentId: string) => void,
    deleteUploadedDocument: (fileId: number) => void
}

const CompanyProfileDocumentContext = createContext<CompanyProfileDocumentContextType | undefined>(undefined)

export default CompanyProfileDocumentContext
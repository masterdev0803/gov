import { createContext } from "react";
import { CompanyProfileData } from "@/model/company_profile/schema";
import { BasicContextType } from "../base-context-type";
import { Auth } from "@/auth/context";

export interface CompanyProfileBasicContextType extends BasicContextType {
    companyProfile: CompanyProfileData | undefined,
}

export interface CompanyProfileContextType extends CompanyProfileBasicContextType {
    createCompanyProfile: (auth: Auth) => void,
    moveCompanyProfile: (companyProfile: CompanyProfileData) => void,
    updateCompanyProfile: (data: any, callback?: (result: any) => void) => void
}

const CompanyProfileContext = createContext<CompanyProfileContextType | undefined>(undefined)

export default CompanyProfileContext
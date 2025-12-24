import { SubContractor } from "@/lib/gsa/type";
import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface SubContractorsBasicContextType extends BasicContextType {
    subContractors: SubContractor[] | undefined,
}

export interface SubContractorsContextType extends SubContractorsBasicContextType {
    loadSubContractors: (naicsCodes: number[]) => void
}

const SubContractorsContext = createContext<SubContractorsContextType | undefined>(undefined)

export default SubContractorsContext
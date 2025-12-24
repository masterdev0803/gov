import { AwardedContracts } from "@/lib/gsa/type"
import { createContext } from "react"
import { BasicContextType } from "../base-context-type"

export interface AwardedContractsBasicContextType extends BasicContextType {
    awardedContracts: AwardedContracts | undefined,
}

export interface AwardedContractsContextType extends AwardedContractsBasicContextType {
    loadAwardedContracts: (naicsCodes: number[]) => void
}

const AwardedContractsContext = createContext<AwardedContractsContextType | undefined>(undefined)

export default AwardedContractsContext
import { TopContractors } from "@/lib/gsa/type"
import { createContext } from "react"
import { BasicContextType } from "../base-context-type"

export interface TopContractorsBasicContextType extends BasicContextType {
    topContractors: TopContractors | undefined
}

export interface TopContractorsContextType extends TopContractorsBasicContextType {
    loadTopContractors: () => void
}

const TopContractorsContext = createContext<TopContractorsContextType | undefined>(undefined)

export default TopContractorsContext
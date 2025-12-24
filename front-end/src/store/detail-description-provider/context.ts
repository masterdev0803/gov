import { createContext } from "react"
import { BasicContextType } from "../base-context-type"

export interface Description {
    description: string
    url: string | undefined
}

export interface DetailDescriptionBasicContextType extends BasicContextType {
    description: Description | undefined,
}

export interface DetailDescriptionContextType extends DetailDescriptionBasicContextType {
    loadDescription: (url: string) => void
}

const DetailDescriptionContext = createContext<DetailDescriptionContextType | undefined>(undefined)

export default DetailDescriptionContext
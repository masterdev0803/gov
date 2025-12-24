import { BasicContextType } from "@/store/base-context-type"
import { BidSuccessRate } from "@/lib/gsa/type"
import { createContext } from "react"

export interface BidSuccessRateData {
    naicsCodes: number[],
    bidSuccessRate: BidSuccessRate[],
}

export interface BidSuccessRateBasicContextType extends BasicContextType {
    bidSuccessRate: BidSuccessRateData | undefined,
}

export interface BidSuccessRateContextType extends BidSuccessRateBasicContextType {
    loadBidSuccessRate: (naicsCodes: number[]) => void
}

const BidSuccessRateContext = createContext<BidSuccessRateContextType | undefined>(undefined)

export default BidSuccessRateContext
import { createContext } from "react";
import { BidAlertData } from "@/model/bid-alert/schema";
import { BasicContextType } from "../base-context-type";
import { Auth } from "@/auth/context";

export interface BidAlertBasicType extends BasicContextType {
    bidAlert: BidAlertData | undefined,
}

export interface BidAlertContextType extends BidAlertBasicType {
    createBidAlertData: (auth: Auth) => void,
    getBidAlertData: () => void,
    updateBidAlertData: (data: any, callback?: (result: any) => void) => void
    deleteBidAlertData: (data: any) => void
}

const BidAlertContext = createContext<BidAlertContextType | undefined>(undefined)

export default BidAlertContext
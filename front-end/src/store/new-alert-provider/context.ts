import { createContext } from "react";
import { NewAlertData } from "@/model/new-alert/schema";
import { BasicContextType } from "../base-context-type";

export interface NewAlertBasicType extends BasicContextType {
    newAlert: NewAlertData | undefined,
}

export interface NewAlertContextType extends NewAlertBasicType {
    getNewAlertData: (data: any) => void,
    updateNewAlertData: (id: number, data: any) => void,
    deleteNewAlertData: (data: any) => void
}

const NewAlertContext = createContext<NewAlertContextType | undefined>(undefined)

export default NewAlertContext
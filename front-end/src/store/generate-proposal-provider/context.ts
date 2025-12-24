import { createContext } from "react";
import { BasicContextType } from "../base-context-type";

export interface Profile {
    full_name: string,
    email: string,
    country: string,
    phone_number: string,
    title: string,
    company: string,
    department: string,
    avatarId: string | number | undefined,
    documentId: string | undefined
}

export interface basicDetailBasicContextType extends BasicContextType {
    setting: Profile | undefined;
}

export interface basicDetailContextType extends basicDetailBasicContextType {
    updatebasicDetail: (data: Profile, userId: any) => void;
    fetchBasicDetail: (userId: number) => Promise<void>;
}
const basicDetailContext = createContext<basicDetailContextType | undefined>(undefined)

export default basicDetailContext

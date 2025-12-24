import { BasicContextType } from "@/store/base-context-type";
import { SalesInMillion } from "@/lib/gsa/type";
import { createContext } from "react";

export interface SalesInMillionData {
    naicsCodes: number[],
    salesInMillions: SalesInMillion[];
}

export interface SalesInMillionsBasicContextType extends BasicContextType {
    salesInMillions: SalesInMillionData | undefined;
}

export interface SalesInMillionsContextType extends SalesInMillionsBasicContextType {
    loadSalesInMillions: (naicsCodes: number[]) => void;
}

const SalesInMillionsContext = createContext<SalesInMillionsContextType | undefined>(undefined)

export default SalesInMillionsContext
import { BasicContextType } from "@/store/base-context-type";
import { createContext } from "react";

export interface CompetitorAnalysisData {
    naicsCodes: number[];
    competitorAnalysis: any;
}
export interface CompetitorAnalysisBasicContextType extends BasicContextType {
    competitorAnalysis: CompetitorAnalysisData | undefined;
}

export interface CompetitorAnalysisContextType extends CompetitorAnalysisBasicContextType {
    loadCompetitorAnalysis: (naicsCodes: number[]) => void;
}

const CompetitorAnalysisContext = createContext<CompetitorAnalysisContextType | undefined>(undefined)

export default CompetitorAnalysisContext
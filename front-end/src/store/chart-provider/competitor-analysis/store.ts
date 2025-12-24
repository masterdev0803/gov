import { createStore } from "zustand-x";
import { CompetitorAnalysisBasicContextType } from "./context";

export const CompetitorAnalysisStore = createStore<CompetitorAnalysisBasicContextType>(
    {
        competitorAnalysis: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "competitorAnalysis",
        persist: false
    }
)
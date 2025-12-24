import { createStore } from "zustand-x";
import { PastPerformanceBenchmarkBasicContextType } from "./context";

export const PastPerformanceBenchmarksStore = createStore<PastPerformanceBenchmarkBasicContextType>(
    {
        pastPerformanceBenchmarks: undefined,
        loading: false,
        error: undefined
    },
    {
        name: "pastPerformanceBenchmarks",
        persist: false
    }
)
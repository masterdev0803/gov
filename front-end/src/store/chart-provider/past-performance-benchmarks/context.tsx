import { BasicContextType } from "@/store/base-context-type";
import { createContext } from "react";

export interface PastPerformanceBenchmarkBasicContextType extends BasicContextType {
    pastPerformanceBenchmarks: any;
}

export interface PastPerformanceBenchmarksContextType extends PastPerformanceBenchmarkBasicContextType {
    loadPastPerformanceBenchmarks: (naicsCodes: number[]) => void;
}

const PastPerformanceBenchmarksContext = createContext<PastPerformanceBenchmarksContextType | undefined>(undefined)

export default PastPerformanceBenchmarksContext
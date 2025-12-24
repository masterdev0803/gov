export enum ChartType {
    SALES_IN_MILLIONS,
    COMPETITOR_ANALYSIS,
    BID_SUCCESS_RATE,
    PAST_PERFORMENCE_BENCHMARKS
}

export interface ChartData {
    title: string,
    description: string,
    type: ChartType
}

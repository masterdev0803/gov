import { Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { ChartData, ChartType } from "./type";
import SalesInMillions from "./sales-in-millions";
import CompetitorAnalysis from "./competitor-analysis";
import BidSuccessRate from "./bid-success-rate";
import { DetailOpportunity } from "@/lib/gsa/type";
import PastPerformanceBenchmarks from "./past-performance-benchmarks";


const ChartComponent = ({ chartType, opportunity }: { chartType: ChartType, opportunity: DetailOpportunity }): JSX.Element => {
    switch (chartType) {
        case ChartType.SALES_IN_MILLIONS:
            return <SalesInMillions opportunity={opportunity} />
        case ChartType.COMPETITOR_ANALYSIS:
            return <CompetitorAnalysis opportunity={opportunity} />
        case ChartType.BID_SUCCESS_RATE:
            return <BidSuccessRate opportunity={opportunity} />
        case ChartType.PAST_PERFORMENCE_BENCHMARKS:
            return <PastPerformanceBenchmarks opportunity={opportunity} />
        default:
            return <></>
    }
}

const Chart = ({ chartData, opportunity }: { chartData: ChartData, opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack bgcolor="var(--mui-palette-common-white)"
            padding={2}>
            <Typography variant="body1"
                fontWeight="bold">
                {t(chartData.title)}
            </Typography>
            <Typography variant="body2"
                color="var(--mui-palette-neutral-600)">
                {t(chartData.description)}
            </Typography>
            {
                <ChartComponent chartType={chartData.type} opportunity={opportunity} />
            }
        </Stack>
    )
}

export default Chart
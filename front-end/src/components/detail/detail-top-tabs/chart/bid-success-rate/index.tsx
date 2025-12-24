import { formatBigNumber } from "@/lib/currency";
import { BidSuccessRate, DetailOpportunity } from "@/lib/gsa/type";
import { Stack } from "@mui/material";
import { JSX, useEffect } from "react";
import {
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Line,
    ComposedChart
} from "recharts";
import { CustomTooltip } from "../sales-in-millions/custom-tooltip";
import { ScaleLoader } from "react-spinners";
import CustomLegend from "../sales-in-millions/custom-legend";
import { useBidSuccessRate } from "@/store/chart-provider/bid-success-rate/hooks";

const Chart = ({ bidSuccessRate }: { bidSuccessRate: BidSuccessRate[] }) => {
    const successRate = bidSuccessRate.reduce((sum: any, item: BidSuccessRate) => {
        return {
            total_bids: sum.total_bids + item.total_bids,
            awarded_bids: sum.awarded_bids + item.awarded_bids
        }
    }, {
        total_bids: 0,
        awarded_bids: 0
    })
    const successRatePercent = Math.round(successRate.awarded_bids / successRate.total_bids * 100)
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
                width={500}
                height={300}
                data={bidSuccessRate.map((item) => {
                    return {
                        ...item,
                        success_rate: successRatePercent
                    }
                })}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time_period.fiscal_year" />
                <YAxis yAxisId="left" tickFormatter={(value) => formatBigNumber(value)} orientation="left" stroke="#2ED3B8" />
                <YAxis yAxisId="right" orientation="right" stroke="#F68511" />
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} layout="vertical" verticalAlign="top" align="center" />
                <Bar yAxisId="left" dataKey="total_bids" fill="#2ED3B8" />
                <Bar yAxisId="left" dataKey="awarded_bids" fill="#20484A" />
                <Line yAxisId="right" type="monotone" dataKey="success_rate" dot={false} stroke="#F68511" />
            </ComposedChart>
        </ResponsiveContainer>
    )
}

const BidSuccessRateChart = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { bidSuccessRate, loading, loadBidSuccessRate } = useBidSuccessRate()
    useEffect(() => {
        if (!loading) {
            if (!bidSuccessRate) {
                loadBidSuccessRate(opportunity.naicsCodes)
            } else if (bidSuccessRate.naicsCodes.join(",") !== opportunity.naicsCodes.join(",")) {
                loadBidSuccessRate(opportunity.naicsCodes)
            }
        }
    })
    return (
        <>
            <Stack spacing={2} sx={{ flexGrow: 1, height: "300px", justifyContent: "center", alignItems: "center" }}>
                {
                    loading ?
                        <ScaleLoader color="var(--mui-palette-primary-300)" /> :
                        bidSuccessRate ? <Chart bidSuccessRate={bidSuccessRate.bidSuccessRate} /> : undefined
                }
            </Stack>
        </>
    )
}

const CompetitorAnalysiss = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <BidSuccessRateChart opportunity={opportunity} />
    )
}

export default CompetitorAnalysiss
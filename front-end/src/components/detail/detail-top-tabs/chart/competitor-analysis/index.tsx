import { useCompetitorAnalysis } from "@/store/chart-provider/competitor-analysis/hooks";
import { formatBigNumber } from "@/lib/currency";
import { DetailOpportunity, CompetitorAnalysis } from "@/lib/gsa/type";
import { Stack } from "@mui/material";
import { JSX, useEffect } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import { CustomTooltip } from "../sales-in-millions/custom-tooltip";
import { ScaleLoader } from "react-spinners";
import CustomLegend from "../sales-in-millions/custom-legend";

const Chart = ({ competitorAnalysis }: { competitorAnalysis: CompetitorAnalysis[] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart width={500} height={300} data={competitorAnalysis} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="company" />
                <YAxis yAxisId="left" tickFormatter={(value) => formatBigNumber(value)} orientation="left" stroke="#2ED3B8" />
                <YAxis yAxisId="right" tickFormatter={(value) => formatBigNumber(value)} orientation="right" stroke="#20484A" />
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} layout="vertical" verticalAlign="top" align="center" />
                <Bar yAxisId="left" dataKey="contracts_won" fill="#2ED3B8" />
                <Bar yAxisId="right" dataKey="total_awarded" fill="#20484A" />
            </BarChart>
        </ResponsiveContainer>
    )
}

const CompetitorAnalysisChart = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { competitorAnalysis, loading, loadCompetitorAnalysis } = useCompetitorAnalysis()
    useEffect(() => {
        if (!loading) {
            if (!competitorAnalysis) {
                loadCompetitorAnalysis(opportunity.naicsCodes)
            } else if (competitorAnalysis.naicsCodes.join(",") !== opportunity.naicsCodes.join(",")) {
                loadCompetitorAnalysis(opportunity.naicsCodes)
            }
        }
    })
    return (
        <>
            <Stack spacing={2} sx={{ flexGrow: 1, height: "300px", justifyContent: "center", alignItems: "center" }}>
                {
                    loading ?
                        <ScaleLoader color="var(--mui-palette-primary-300)" /> :
                        competitorAnalysis ? <Chart competitorAnalysis={competitorAnalysis.competitorAnalysis} /> : undefined
                }
            </Stack>
        </>
    )
}

const CompetitorAnalysiss = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <CompetitorAnalysisChart opportunity={opportunity} />
    )
}

export default CompetitorAnalysiss
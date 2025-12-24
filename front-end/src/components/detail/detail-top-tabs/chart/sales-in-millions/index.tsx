import { useSalesInMillions } from "@/store/chart-provider/sales-in-millions/hooks";
import { formatBigNumber } from "@/lib/currency";
import { DetailOpportunity, SalesInMillion } from "@/lib/gsa/type";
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
    ResponsiveContainer,
} from "recharts";
import { CustomTooltip } from "./custom-tooltip";
import { ScaleLoader } from "react-spinners";
import CustomLegend from "./custom-legend";

const Chart = ({ salesInMillions }: { salesInMillions: SalesInMillion[] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart width={500} height={300} data={salesInMillions} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="agency_name" />
                <YAxis tickFormatter={(value) => formatBigNumber(value)} />
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} layout="vertical" verticalAlign="top" align="center" />
                <Bar dataKey="fixed_price" stackId="a" fill="#F68511" />
                <Bar dataKey="cost_plus" stackId="a" fill="#ED6A5A" />
                <Bar dataKey="time_materials" stackId="a" fill="#20484A" />
                <Bar dataKey="indefinite_delivery" stackId="a" fill="#2ED3B8" />
            </BarChart>
        </ResponsiveContainer>
    )
}

const SalesInMillionsChart = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { salesInMillions, loading, loadSalesInMillions } = useSalesInMillions()
    useEffect(() => {
        if (!loading) {
            if (!salesInMillions) {
                loadSalesInMillions(opportunity.naicsCodes)
            } else if (salesInMillions.naicsCodes.join(",") !== opportunity.naicsCodes.join(",")) {
                loadSalesInMillions(opportunity.naicsCodes)
            }
        }
    })
    return (
        <Stack spacing={2} sx={{ flexGrow: 1, height: "300px", justifyContent: "center", alignItems: "center" }}>
            {
                loading ?
                    <ScaleLoader color="var(--mui-palette-primary-300)" /> :
                    salesInMillions ? <Chart salesInMillions={salesInMillions.salesInMillions} /> : undefined
            }
        </Stack>
    )
}

const SalesInMillions = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <SalesInMillionsChart opportunity={opportunity} />
    )
}

export default SalesInMillions
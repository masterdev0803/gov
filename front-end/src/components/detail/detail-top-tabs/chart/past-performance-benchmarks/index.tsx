import { usePastPerformanceBenchmarks } from "@/store/chart-provider/past-performance-benchmarks/hooks"
import { DetailOpportunity } from "@/lib/gsa/type"
import { Stack } from "@mui/material"
import { useEffect } from "react"
import { ScaleLoader } from "react-spinners"
import { ComposedChart, ResponsiveContainer } from "recharts"

const Chart = ({ pastPerformanceBenchmarks }: { pastPerformanceBenchmarks: any }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart width={500} height={300} data={pastPerformanceBenchmarks} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>

            </ComposedChart>
        </ResponsiveContainer>
    )
}

const PastPerformanceBenchmarksChart = ({ opportunity }: { opportunity: DetailOpportunity }) => {
    const { pastPerformanceBenchmarks, loading, loadPastPerformanceBenchmarks } = usePastPerformanceBenchmarks()
    useEffect(() => {
        if (!pastPerformanceBenchmarks) {
            loadPastPerformanceBenchmarks(opportunity.naicsCodes)
        }
    })
    return (
        <Stack>
            {
                loading ? <ScaleLoader color="var(--mui-palette-primary-300)" /> :
                    pastPerformanceBenchmarks ? <Chart pastPerformanceBenchmarks={pastPerformanceBenchmarks} /> : undefined
            }
        </Stack>
    )
}

const PastPerformanceBenchmarks = ({ opportunity }: { opportunity: DetailOpportunity }) => {
    return (
        <PastPerformanceBenchmarksChart opportunity={opportunity} />
    )
}

export default PastPerformanceBenchmarks
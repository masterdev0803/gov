import { DetailOpportunity } from "@/lib/gsa/type";
import { Divider, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import Chart from "./chart";
import { ChartData, ChartType } from "./chart/type";

const InsightsTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    const charts: ChartData[] = [
        {
            title: "sales_in_millions",
            description: "this_chart_shows_how_different_agencies_distribut_funds_across_various_contract_types",
            type: ChartType.SALES_IN_MILLIONS
        },
        {
            title: "competitor_analysis",
            description: "identify_who_your_competitors_are_and_how_much_they_have_been_awarded_in_similar_solicitations",
            type: ChartType.COMPETITOR_ANALYSIS
        },
        {
            title: "bid_success_rate_over_time",
            description: "identify_who_your_competitors_are_and_how_much_they_have_been_awarded_in_similar_solicitations",
            type: ChartType.BID_SUCCESS_RATE
        },
        {
            title: "past_performance_benchmarks",
            description: "refine_your_pricing_strategy_by_understanding_past_discrepancies_between_bid_expectations_and_actual_award_amounts",
            type: ChartType.PAST_PERFORMENCE_BENCHMARKS
        }
    ]
    return (
        <Stack divider={<Divider />}
            padding={2}
            spacing={2}>
            <Typography variant="h5">
                {t("the_evaluating_insights_below_will_help_you_in_evaluating_this_solicitation")}
            </Typography>
            <Stack sx={{ bgcolor: "var(--mui-palette-neutral-100)", borderRadius: "12px" }}
                divider={<Divider />}
                padding={2}>
                {
                    charts.map((item) => {
                        return <Chart key={item.title} chartData={item} opportunity={opportunity} />
                    })
                }
            </Stack>
        </Stack>
    )
}

export default InsightsTab
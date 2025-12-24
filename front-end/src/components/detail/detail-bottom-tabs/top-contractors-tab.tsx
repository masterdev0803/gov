import { useTopContractors } from "@/store/top-contractors-provider/hooks";
import { formatBigNumber } from "@/lib/currency";
import { TopContractor } from "@/lib/gsa/type";
import { Box, Grid2, Stack, Typography } from "@mui/material";
import { JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ScaleLoader } from "react-spinners";

const TopContractorItem = ({ topContractor }: { topContractor: TopContractor }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack
            sx={{
                border: "2px solid var(--mui-palette-neutral-200)",
                borderRadius: "12px",
                minHeight: "100%"
            }}
            spacing={1}
            padding={2}>
            <Typography variant="body1">
                {topContractor.name}
            </Typography>
            <Typography variant="body2"
                sx={{ color: "var(--mui-palette-neutral-400)" }}>
                {`${t("awarded_amount")}: $${formatBigNumber(topContractor.amount)}`}
            </Typography>
        </Stack>
    )
}

const TopContractors = (): JSX.Element => {
    const { t } = useTranslation()
    const { topContractors, loading, loadTopContractors } = useTopContractors()
    useEffect(() => {
        if (!topContractors && !loading) {
            loadTopContractors()
        }
    })
    return (
        <Stack>
            <Typography variant="h5">
                {t("leading_contractors_in_this_industry")}
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: "240px" }} display="flex" justifyContent="center" alignItems="center" marginTop={2}>
                {
                    loading ?
                        <ScaleLoader color="var(--mui-palette-primary-300)" />
                        : <Grid2 container spacing={2}>
                            {
                                topContractors ? (topContractors.results || []).map((item: TopContractor) => {
                                    return (
                                        <Grid2 key={item.name} size={6}>
                                            <TopContractorItem topContractor={item} />
                                        </Grid2>
                                    )
                                }) : undefined
                            }
                        </Grid2>
                }
            </Box>
        </Stack>
    )
}

const TopContractorsTab = (): JSX.Element => {
    return (
        <TopContractors />
    )
}

export default TopContractorsTab
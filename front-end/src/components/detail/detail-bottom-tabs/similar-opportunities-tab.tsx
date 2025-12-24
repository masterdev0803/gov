import { useSimilarOpportunity } from "@/store/similar-opportunity-provider/hooks";
import { DetailOpportunity, Opportunity } from "@/lib/gsa/type";
import { Box, Grid2, Stack, Typography } from "@mui/material";
import { JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ScaleLoader } from "react-spinners";

const SimilarOpportunity = ({ opportunity }: { opportunity: Opportunity }): JSX.Element => {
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
                {opportunity.title}
            </Typography>
            <Typography variant="body2"
                sx={{
                    bgcolor: "var(--mui-palette-primary-200)",
                    padding: "5px 10px",
                    borderRadius: "12px",
                    width: "fit-content"
                }}>
                {opportunity.type}
            </Typography>
            <Typography variant="body2">
                {opportunity.summaryText}
            </Typography>
        </Stack>
    )
}

const SimilarOpportunities = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    const { similarOpportunities, loading, loadSimilarOpportunities } = useSimilarOpportunity()
    useEffect(() => {
        if (!similarOpportunities && opportunity?.naicsCode && !loading) {
            loadSimilarOpportunities(opportunity.naicsCode)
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
                                similarOpportunities ? similarOpportunities.map((item: Opportunity) => {
                                    return (
                                        <Grid2 key={item.noticeId} size={6}>
                                            <SimilarOpportunity opportunity={item} />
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

const SimilarOpportunitiesTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <SimilarOpportunities opportunity={opportunity} />
    )
}

export default SimilarOpportunitiesTab
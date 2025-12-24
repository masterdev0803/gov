import { useAwardedContracts } from "@/store/awarded-contracts-provider/hooks";
import { formatBigNumber } from "@/lib/currency";
import { formattedDate } from "@/lib/gsa/parse";
import { AwardedContract, DetailOpportunity } from "@/lib/gsa/type";
import { Box, Grid2, Stack, Typography } from "@mui/material";
import { JSX, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ScaleLoader } from "react-spinners";

const Indicator = ({ label, value }: { label: string, value: string }) => {
    return (
        <Stack direction="row">
            <Typography variant="body1" fontWeight={600}>
                {`${label}:`}
            </Typography>
            <Typography variant="body1" ml={1}>
                {value}
            </Typography>
        </Stack>
    )
}

const AwardedContractCard = ({ awardedContract }: { awardedContract: AwardedContract }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack
            sx={{
                border: "2px solid var(--mui-palette-neutral-200)",
                borderRadius: "12px",
                minHeight: "100%",
            }}
            justifyContent="space-between"
            spacing={2}
            padding={2}>
            <Typography variant="body1">
                {awardedContract.Description}
            </Typography>
            <Typography variant="body1"
                sx={{
                    bgcolor: "var(--mui-palette-primary-200)",
                    padding: "5px 10px",
                    borderRadius: "12px",
                    width: "fit-content"
                }}>
                {awardedContract["Contract Award Type"]}
            </Typography>
            <Typography variant="body1" sx={{ color: "var(mui-palette-neutral-200)", flexGrow: 1 }}>
                {awardedContract.summaryText}
            </Typography>
            <Stack spacing={1}>
                <Indicator label={t("total_obligation")} value={formatBigNumber(awardedContract["Award Amount"])} />
                <Indicator label={t("recipient_name")} value={awardedContract["Recipient Name"]} />
                <Indicator label={t("awarding_agency")} value={awardedContract["Awarding Agency"]} />
                <Indicator label={t("start_date")} value={formattedDate(awardedContract["Start Date"])} />
            </Stack>
        </Stack>
    )
}

const AwardedContracts = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { awardedContracts, loading, loadAwardedContracts } = useAwardedContracts()
    const { t } = useTranslation()
    useEffect(() => {
        if (!awardedContracts && opportunity?.naicsCodes) {
            loadAwardedContracts(opportunity.naicsCodes)
        }
    })
    return (
        <Stack>
            <Typography variant="h5">
                {t("similar_previously_awarded_contracts")}
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: "240px" }} display="flex" justifyContent="center" alignItems="center" marginTop={2}>
                {
                    loading ?
                        <ScaleLoader color="var(--mui-palette-primary-300)" />
                        : <Grid2 container spacing={2}>
                            {
                                awardedContracts && awardedContracts.results ? awardedContracts.results.map((item: AwardedContract) => {
                                    return (
                                        <Grid2 key={item["Award ID"]} size={6}>
                                            <AwardedContractCard awardedContract={item} />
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

const AwardedContractsTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <AwardedContracts opportunity={opportunity} />
    )
}

export default AwardedContractsTab
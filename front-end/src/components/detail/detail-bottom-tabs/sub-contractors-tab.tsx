import { useSubContractors } from "@/store/sub-contractors-provider/hooks";
import { DetailOpportunity, SubContractor } from "@/lib/gsa/type";
import { Box, Divider, Grid2, Stack, Typography } from "@mui/material";
import { JSX, ReactNode, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ScaleLoader } from "react-spinners";
import { Star } from "@phosphor-icons/react/dist/ssr/Star";
import { MapPinLine } from "@phosphor-icons/react/dist/ssr/MapPinLine";
import { GlobeSimple } from "@phosphor-icons/react/dist/ssr/GlobeSimple";
import { Phone } from "@phosphor-icons/react/dist/ssr/Phone";
import { Clock } from "@phosphor-icons/react/dist/ssr/Clock";

const InfoItem = ({ icon, label }: { icon: ReactNode, label: string }): JSX.Element => {
    return (
        <Stack direction="row" spacing={1} padding={1} justifyContent="flex-start" alignItems="center">
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "15.62px", height: "15.62px" }}>
                {icon}
            </Box>
            <Typography sx={{ flexGrow: 1 }} variant="body2" color="var(--mui-palette-neutral-600)">
                {label}
            </Typography>
        </Stack>
    )
}

const SubContractorUI = ({ subContractor }: { subContractor: SubContractor }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack
            sx={{
                border: "2px solid var(--mui-palette-neutral-200)",
                borderRadius: "12px",
                minHeight: "100%"
            }}
            spacing={1}
            padding={2}
            divider={<Divider />}>
            <Typography variant="body1" fontWeight="bold">
                {subContractor.name}
            </Typography>
            <Stack>
                <InfoItem icon={<Star />} label={`${subContractor.rating} (${subContractor.user_ratings_total}) reviews`} />
                <InfoItem icon={<MapPinLine />} label={`${subContractor.formatted_address}`} />
                <InfoItem icon={<Clock />} label={`${subContractor?.opening_hours?.open_now ? t("open_now") : t("close_now")}`} />
                <InfoItem icon={<GlobeSimple />} label={`${subContractor.website}`} />
                <InfoItem icon={<Phone />} label={`${subContractor.international_phone_number}`} />
            </Stack>
        </Stack>
    )
}

const SubContractors = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    const { subContractors, loading, loadSubContractors } = useSubContractors()
    useEffect(() => {
        if (!subContractors && !loading) {
            loadSubContractors(opportunity.naicsCodes)
        }
    })
    return (
        <Stack>
            <Typography variant="h5">
                {t("potential_sub_contractors")}
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: "240px" }} display="flex" justifyContent="center" alignItems="center" marginTop={2}>
                {
                    loading ?
                        <ScaleLoader color="var(--mui-palette-primary-300)" />
                        : <Grid2 container spacing={2}>
                            {
                                subContractors ? subContractors.map((item: SubContractor) => {
                                    return (
                                        <Grid2 key={item.name} size={6}>
                                            <SubContractorUI subContractor={item} />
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

const SubContractorsTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <SubContractors opportunity={opportunity} />
    )
}

export default SubContractorsTab
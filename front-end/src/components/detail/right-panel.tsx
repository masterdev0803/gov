import { parseDueDate, parseFullParentPathName, parseOfficeAddress, parsePlaceOfPerformance, parsePostedDate, parsePrimaryContact } from "@/lib/gsa/parse";
import { Box, Card, CardContent, Divider, Stack, Step, StepLabel, Stepper, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { AddressBook } from "@phosphor-icons/react/dist/ssr/AddressBook";
import { Check } from "@phosphor-icons/react/dist/ssr/Check";
import { ChatText } from "@phosphor-icons/react/dist/ssr/ChatText";
import { CalendarCheck } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { DetailOpportunity } from "@/lib/gsa/type";

const InfoItem = ({ label, value }: { label: string, value: string }) => {
    return (
        <Stack spacing={1}>
            <Typography>
                {label}
            </Typography>
            <Typography variant="body2" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                {value}
            </Typography>
        </Stack>
    )
}

const RightPanel = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    const primaryContact = parsePrimaryContact(opportunity?.pointOfContact || [])
    const timeLine = [
        {
            icon: <Box sx={{ bgcolor: "var(--mui-palette-primary-900)", display: "flex", borderRadius: "50%", color: "var(--mui-palette-common-white)", justifyContent: "center", alignItems: "center" }} width="24px" height="24px"><Check /></Box>,
            label: t("posted"),
            value: opportunity ? parsePostedDate(opportunity.postedDate, t) : t("undefine")
        },
        {
            icon: <Box sx={{ bgcolor: "var(--mui-palette-primary-900)", display: "flex", borderRadius: "50%", color: "var(--mui-palette-common-white)", justifyContent: "center", alignItems: "center" }} width="24px" height="24px"><ChatText /></Box>,
            label: t("updated"),
            value: opportunity ? parsePostedDate(opportunity.updatedDate || opportunity.postedDate, t) : t("undefine")
        },
        {
            icon: <Box sx={{ bgcolor: "var(--mui-palette-neutral-200)", display: "flex", borderRadius: "50%", color: "var(--mui-palette-common-white)", justifyContent: "center", alignItems: "center" }} width="24px" height="24px"><CalendarCheck /></Box>,
            label: t("due_date"),
            value: opportunity ? parseDueDate(opportunity.responseDeadLine, t) : t("undefine")
        }
    ]
    return (
        <Stack spacing={2}>
            <Card>
                <CardContent>
                    <Stack spacing={2} divider={<Divider />}>
                        <Stack spacing={2}>
                            <Typography variant="body2" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                                {
                                    t("details")
                                }
                            </Typography>
                            <InfoItem label={t("id")} value={opportunity ? opportunity.noticeId : t("undefine")} />
                            <InfoItem label={t("naics_code")} value={opportunity ? opportunity.naicsCodes.join(",") : t("undefine")} />
                            <InfoItem label={t("fpds_code")} value={opportunity ? opportunity.classificationCode : t("undefine")} />
                            <InfoItem label={t("notice_type")} value={opportunity ? opportunity.type : t("undefine")} />
                            <InfoItem label={t("buyer")} value={opportunity ? parseFullParentPathName(opportunity.fullParentPathName).departmentName || t("undefine") : t("undefine")} />
                            <InfoItem label={t("office")} value={opportunity ? parseOfficeAddress(opportunity.officeAddress) : t("undefine")} />
                            <InfoItem label={t("place_of_performance")} value={opportunity ? parsePlaceOfPerformance(opportunity.placeOfPerformance) : t("undefine")} />
                        </Stack>
                        <Stack>
                            <Typography sx={{ color: "var(--mui-palette-neutral-500)" }}>
                                {
                                    t("primary_contact")
                                }
                            </Typography>
                            <Box sx={{ borderRadius: "12px", bgcolor: "var(--mui-palette-neutral-100)" }} padding={2}>
                                {
                                    primaryContact ?
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <AddressBook size={25} />
                                            <Stack spacing={1}>
                                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                                    {primaryContact.fullName}
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                                    {primaryContact.phone}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: "var(--mui-palette-primary-500)" }}>
                                                    {primaryContact.email}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                        : undefined
                                }
                            </Box>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>
            <Card>
                <CardContent>
                    <Typography variant="body2" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                        {t("time_line")}
                    </Typography>
                    <Stepper orientation="vertical">
                        {
                            timeLine.map((item) => {
                                return (
                                    <Step key={item.label}>
                                        <StepLabel slotProps={{
                                            stepIcon: {
                                                icon: item.icon
                                            }
                                        }}>
                                            <Typography variant="body1" sx={{ fontWeight: "bold", color: "var(--mui-palette-primary-900)" }}>
                                                {item.label}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                                                {item.value}
                                            </Typography>
                                        </StepLabel>
                                    </Step>
                                )
                            })
                        }
                    </Stepper>
                </CardContent>
            </Card>
        </Stack>
    )
}

export default RightPanel
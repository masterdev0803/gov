import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import AttachmentBox from "./attachment-box";
import { DetailOpportunity, ResourceLink } from "@/lib/gsa/type";

const SmartSummaryTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack sx={{ padding: "50px 10px" }} spacing={2} divider={<Divider />}>
            <Stack spacing={2}>
                <Typography variant="h5">
                    {t("building_technologies_and_ideas_that_move_us_as_the_leaders_in_augmented_reality")}
                </Typography>
                <Typography>
                    {opportunity.summaryText || t("undefine")}
                </Typography>
            </Stack>
            <Stack spacing={2}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                        {t("attachments")}
                    </Typography>
                    <Button endIcon={<DownloadSimple />}>
                        {t("download_all")}
                    </Button>
                </Box>
                <Stack sx={{ border: `1px solid var(--mui-palette-neutral-200)`, borderRadius: "20px", padding: "10px" }} spacing={2} divider={<Divider />}>
                    {
                        opportunity.resourceLinks.map((link: ResourceLink, index: number) => {
                            return (
                                <AttachmentBox key={index} index={index} link={link} />
                            )
                        })
                    }
                </Stack>
            </Stack>
        </Stack>
    )
}

export default SmartSummaryTab
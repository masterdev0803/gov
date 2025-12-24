import { ResourceLink } from "@/lib/gsa/type";
import { summarizeDate } from "@/utils/date_time";
import { Button, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";

const AttachmentBox = ({ index, link }: { index: number, link: ResourceLink }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack direction="row" justifyContent="space-between" alignItems="center" padding={2}>
            <Stack spacing={2}>
                <Typography variant="h5">
                    {`${t("attachment")} ${index + 1}`}
                </Typography>
                <Typography sx={{ color: "var(--mui-palette-neutral-500)" }}>
                    {link.fileName || t("undefine")}
                </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={2}>
                <Typography variant="body1" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                    {t("updated")}: {link.lastModified ? summarizeDate(link.lastModified, t) : t("undefine")}
                </Typography>
                <Button>
                    <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                        {t("summarize")}
                    </Typography>
                </Button>
            </Stack>
        </Stack>
    )
}

export default AttachmentBox
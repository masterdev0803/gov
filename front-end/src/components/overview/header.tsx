import { Box, Typography } from "@mui/material"
import { useTranslation } from "react-i18next"

const OverViewHeader = () => {
    const { t } = useTranslation()
    return (
        <Box sx={{
            bgcolor: "var(--mui-palette-primary-main)",
            padding: "64px 32px",
            borderRadius: "20px",
        }}>
            <Typography variant="h1" fontSize={36} fontWeight={500} sx={{ color: "var(--mui-palette-primary-contrastText)" }}>
                {`${t("new_contracts_matched_for_you")}`}
            </Typography>
            <Typography variant="body2" fontSize={16} fontWeight={500} sx={{ color: "var(--mui-palette-neutral-200)" }} mt={1}>
                {t("instantly_see_fresh_govment_contracting_opportunities_tailored_to_your_preferences")}
            </Typography>
        </Box>
    )
}

export default OverViewHeader
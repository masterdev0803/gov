import { Stack, Typography } from "@mui/material";
import { ReactNode, JSX } from "react";
import { useTranslation } from "react-i18next";

const CompanyProfileLayout = ({ children }: { children: ReactNode }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Stack
            sx={{
                padding: "24px"
            }}
            spacing={2}>
            <Stack spacing={1}>
                <Typography variant="h5">
                    {t("company_profile")}
                </Typography>
                <Typography variant="body1" color="var(--mui-palette-primary-900)">
                    {t("manage_your_company_information_and_documents")}
                </Typography>
            </Stack>
            <Stack spacing={2}>
                {
                    children
                }
            </Stack>
        </Stack>
    )
}

export default CompanyProfileLayout
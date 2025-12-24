import OpportunityTable from "@/components/saved-opportunities/opportunities_table";
import { Avatar, Box, Card, CardContent, CardHeader, Stack, Typography } from "@mui/material"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { useTranslation } from "react-i18next";

export const SavedOpportunitiesPage = () => {
    const { t } = useTranslation();
    return (
        <Stack>
            <Box>
                <Typography paddingTop={3} paddingLeft={3} fontWeight={500} fontSize={"27px"}>{t('saved_opportunities')}</Typography>
                <Typography paddingTop={2} paddingLeft={3} paddingBottom={1} >{t('saved_opportunities_comment')}</Typography>
            </Box>
            <Stack padding={3}>
                <Card>
                    <CardHeader
                        sx={{ width: "82%", display: "inline-flex" }}
                        avatar={<Avatar><FileText size={20} /></Avatar>}
                        title={t("saved_opportunities")} />
                    <CardContent>
                        <OpportunityTable />
                    </CardContent>
                </Card>
            </Stack>
        </Stack >
    )
}
import { Avatar, Button, Card, CardActions, CardContent, CardHeader, Typography } from "@mui/material";
import { JSX } from "react";
import { Warning } from "@phosphor-icons/react/dist/ssr/Warning";
import { useTranslation } from "react-i18next";

export const DeleteAccount = (): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Card>
            <CardHeader
                avatar={<Avatar><Warning size={21} /></Avatar>}
                title={t("delete_account")} />
            <CardContent>
                <Typography>
                    {t("delete_your_account_and_all_of_your_source_data")}
                </Typography>
            </CardContent>
            <CardActions>
                <Button variant="outlined" color="error">
                    {t("delete_account")}
                </Button>
            </CardActions>
        </Card>
    )
}
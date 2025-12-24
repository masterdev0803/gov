import { Avatar, Card, CardContent, CardHeader } from "@mui/material"
import { useTranslation } from "react-i18next"
import { Info } from "@phosphor-icons/react/dist/ssr/Info";
import BusinessDescription from "@/components/company-profile/business-description";

export const BusinessDecriptionPage = () => {
    const { t } = useTranslation()
    return (
        <Card>
            <CardHeader
                avatar={<Avatar><Info size={20} /></Avatar>}
                title={t("business_description")} />
            <CardContent>
                <BusinessDescription />
            </CardContent>
        </Card>
    )
}
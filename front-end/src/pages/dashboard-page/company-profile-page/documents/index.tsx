import { Avatar, Card, CardContent, CardHeader } from "@mui/material"
import { useTranslation } from "react-i18next"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { ProfileDocuments } from "@/components/company-profile/profile-documents";

export const DocumentsPage = () => {
    const { t } = useTranslation()
    return (
        <>
            <Card>
                <CardHeader
                    avatar={<Avatar><FileText size={20} /></Avatar>}
                    title={t("documents")} />
                <CardContent>
                    <ProfileDocuments />
                </CardContent>
            </Card>
        </>
    )
}
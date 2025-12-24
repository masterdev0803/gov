import { Avatar, Card, CardContent, CardHeader } from "@mui/material"
import { useTranslation } from "react-i18next"
import { Buildings } from "@phosphor-icons/react/dist/ssr/Buildings";
import ProfileInformation from "@/components/company-profile/profile-information-form";
import { DeleteAccount } from "@/components/company-profile/delete-account";

export const ProfileInformationPage = () => {
    const { t } = useTranslation()
    return (
        <>
            <Card>
                <CardHeader
                    avatar={<Avatar><Buildings size={20} /></Avatar>}
                    title={t("profile_information")} />
                <CardContent>
                    <ProfileInformation />
                </CardContent>
            </Card>
            <DeleteAccount />
        </>
    )
}
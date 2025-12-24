import { Avatar, Card, CardContent, CardHeader, Typography, Stack, Divider } from "@mui/material";
import { blue } from "@mui/material/colors";
import { DeleteAccount } from "@/components/company-profile/delete-account";
import { useTranslation } from "react-i18next";
import Switch from '@mui/material/Switch';
import GenerateProposalForm from "@/components/generate-proposal-page/generate-proposal-form";

export const GenerateProposal = () => {
    const { t } = useTranslation()

    return (
        <Card>
            <Stack sx={{ padding: '24px', height: '100%' }}>
                <Stack sx={{ fontSize: '32px', gap: '32px', margin: '20px', fontWeight: '500' }}>{t("settings")}</Stack>
                <Stack sx={{ fontSize: '16px', gap: '32px', marginLeft: '20px', marginBottom: '20px', fontWeight: '400' }}>{t("manage_your_company_information_and_documents")}</Stack>
                <Card>
                    <Stack padding={"24px"}>
                        <CardHeader
                            avatar={
                                <Avatar sx={{ bgcolor: blue[500], height: '40px', width: '40px' }}
                                    aria-label="profile"
                                />
                            }
                            title={t("basic_details")}
                            sx={{
                                padding: 2,
                                textAlign: "left"
                            }}>
                        </CardHeader>
                    </Stack>
                    <CardContent sx={{ padding: 4, marginTop: '-40px' }}>
                        <GenerateProposalForm />
                    </CardContent>
                </Card>
            </Stack >

            <Stack sx={{ padding: '24px' }}>
                <Card>
                    <Stack direction={"row"} sx={{ alignItems: 'baseline' }}>
                        <CardHeader avatar={<Avatar sx={{ bgcolor: blue[500], height: '40px', width: '40px' }}
                            aria-label="profile" />}
                            title={t("notifications")}
                        />
                    </Stack>
                    <Stack sx={{ padding: '24px' }}>
                        <Stack justifyContent={"right"} alignItems={'end'} sx={{ width: '100%', height: 0 }}>
                            <Switch />
                        </Stack>
                        <Typography sx={{ fontWeight: '500', marginBottom: '14px' }}>{t("receive_all_notifications_from_govscout")}</Typography>
                        <Typography sx={{ fontSize: '14px', color: '#667085', marginBottom: '20px' }}>{t("you_are_allowed_to_accept_all_notifications_from_govscout")}</Typography>
                        <Divider />
                    </Stack>
                </Card>
            </Stack>
            <Stack sx={{ padding: '24px' }}>
                <DeleteAccount />
            </Stack>
        </Card >
    )
}
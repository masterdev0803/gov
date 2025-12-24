import { Avatar, Backdrop, Box, Button, Card, CardContent, CardHeader, Fade, Modal, Stack, Typography } from "@mui/material";
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { useTranslation } from "react-i18next";
import AlertTable from '@/components/bid-alerts/schedule-bid-alerts/alert-table'
import { useState } from "react";
import { BidNewAlert } from "@/components/bid-alerts/schedule-bid-alerts/bid-new-alert";
const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "40%",
    bgcolor: 'background.paper',
    border: '1px solid white',
    borderRadius: '14px',
    boxShadow: 24,
    p: 4,
};


export const ScheduleNewAlert = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    return (
        <Stack>
            <Box>
                <Typography paddingTop={3} paddingLeft={3} fontWeight={500} fontSize={"27px"}>{t('schedule_bid_alerts')}</Typography>
                <Typography paddingTop={2} paddingLeft={3} paddingBottom={1} >{t('schedule_alerts_announcement')}</Typography>
            </Box>
            <Stack padding={3}>
                <Card>
                    <CardHeader
                        sx={{ width: "82%", display: "inline-flex" }}
                        avatar={<Avatar><FileText size={20} /></Avatar>}
                        title={t("current_alerts")} />
                    <Button onClick={handleOpen} variant="contained">{t('schedule_a_new_alert')}</Button>
                    <CardContent>
                        <AlertTable />
                    </CardContent>
                </Card>
            </Stack>
            <Stack>
                <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={open}
                    onClose={handleClose}
                    closeAfterTransition
                    slots={{ backdrop: Backdrop }}
                    slotProps={{
                        backdrop: {
                            timeout: 500,
                        },
                    }}
                >
                    <Fade in={open}>
                        <Stack sx={style}>
                            <Stack>
                                <Box>
                                    <Typography paddingTop={1} paddingLeft={3} fontWeight={500} fontSize={"27px"}>{t('schedule_a_new_bid_alert')}</Typography>
                                    <Typography paddingTop={2} paddingLeft={3} paddingBottom={1} >{t('schedule_a_new_bid_alert_announcement')}</Typography>
                                </Box>
                                <Stack>
                                    <BidNewAlert onModalClose={handleClose} />
                                </Stack>
                            </Stack>
                        </Stack>
                    </Fade>
                </Modal>
            </Stack>
        </Stack >
    )
}
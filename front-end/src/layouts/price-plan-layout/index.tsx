import { Box, Badge, Stack } from "@mui/material";
import { JSX, ReactNode } from "react";
import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';


const PricePlanLayout = ({ children }: { children: ReactNode }): JSX.Element => {
    const { t } = useTranslation();
    return (
        <Stack spacing={1} justifyContent="flex-start" alignItems="center" height="100vh">
            <Stack justifyContent="center" alignItems="center" padding={2}>
                <Typography
                    fontWeight="500"
                    fontSize="36px"
                    lineHeight="120%"
                    letterSpacing="-1%">
                    {t("start_today_find_your_next_gsa_contract_in_seconds")}<br />
                </Typography>
                <Typography
                    fontWeight="400"
                    fontSize="16px"
                    color="#667085"
                    lineHeight="150%"
                    letterSpacing="0px">
                    {t("join_smbs_using_govscout_to_find_their_next_gsa_and_sled_contracts")}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                    <FormGroup>
                        <Badge
                            color="primary"
                            badgeContent="25% off"
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            sx={{
                                osition: 'absolute',
                                top: 29,
                                right: -33,
                            }}
                        />
                        <FormControlLabel control={<Switch defaultChecked />} label="Yearly payment" />
                    </FormGroup>
                </Box>
            </Stack>
            {
                children
            }
        </Stack>
    )
}

export default PricePlanLayout
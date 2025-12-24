
import { usePayment } from "@/store/payment-provider/hooks";
import { Button, Card, Typography, Stack, CardActions, CardContent, Divider } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/auth/hooks";
import { useEffect } from "react";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SvgIcon from "../core/icon";
import { useNavigate } from "react-router-dom";
import { getPeriod, getPlanIcon, getPrice, getPricePlan, getRoles } from "@/lib/stripe";
import { CircleLoader } from "react-spinners";


export const PriceSelectionForm = () => {
    const { auth } = useAuth();
    const { t } = useTranslation();
    const { plans, loading, loadPlans } = usePayment()
    const navigate = useNavigate()
    const pricePlans = plans?.plans.data.sort((a, b) => a.amount - b.amount).map((item, index) => {
        return {
            id: item.id,
            price: getPrice(item.amount),
            icon: getPlanIcon(index),
            period: getPeriod(item.interval),
            roles: getRoles(index),
            plan: getPricePlan(index)
        }
    })
    const handleSelectPlan = (planId: string) => {
        navigate(`/dashboard/price-plan/payment-selection/${planId}`)
    }
    useEffect(() => {
        if (auth && !loading && !plans) {
            loadPlans()
        }
    })
    if (pricePlans) {
        return (
            <Stack direction="row" gap="32px">
                {
                    pricePlans.map((item) => {
                        return (
                            <Card
                                key={item.plan}
                                sx={{
                                    borderRadius: 1,
                                    width: "363px",
                                    minHeight: "448px",
                                    maxHeight: "448px",
                                    padding: "10px",
                                    display: 'flex',
                                    flexDirection: "column"
                                }}>
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Stack spacing={1} divider={<Divider />}>
                                        <Stack spacing={1}>
                                            <Stack width="24px" height="33px">
                                                <SvgIcon icon={item.icon} />
                                            </Stack>
                                            <Stack direction="row" width="75px" height="38px" justifyContent="flex-start" alignItems="baseline">
                                                <Typography fontWeight="500" fontSize="32px">${item.price}</Typography>
                                                <Typography fontWeight="400" fontSize="14px">/{item.period}</Typography>
                                            </Stack>
                                            <Typography variant="h6" fontWeight="500" fontSize="18px" marginTop={1}>{t(item.plan)}</Typography>
                                            <Typography color="#667085">{t("to_familiarize_yourself_with_our_tools")}</Typography>
                                        </Stack>
                                        <Stack spacing={1}>
                                            {
                                                item.roles.map((val) => {
                                                    return (
                                                        <Stack key={val} direction="row" spacing={1}>
                                                            <CheckCircleIcon color="primary" />
                                                            <Typography>
                                                                {t(val)}
                                                            </Typography>
                                                        </Stack>
                                                    )
                                                })
                                            }
                                        </Stack>
                                    </Stack>
                                </CardContent>
                                <CardActions>
                                    <Button
                                        sx={{
                                            fontWeight: "500",
                                            color: "var(--mui-palette-common-black)",
                                            bgcolor: "var(--mui-palette-common-white)",
                                            "&:hover": {
                                                color: "var(--mui-palette-common-white)",
                                                bgcolor: "var(--mui-palette-primary-900)",
                                            }
                                        }}
                                        variant="outlined"
                                        onClick={() => {
                                            handleSelectPlan(item.id)
                                        }}
                                        fullWidth>
                                        {t("start")}
                                    </Button>
                                </CardActions>
                            </Card>
                        )
                    })
                }
            </Stack >
        );
    } else {
        return <CircleLoader loading={true} />
    }
};
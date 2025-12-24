import { Stack, Typography } from "@mui/material";
import { JSX, useState } from "react";
import { useTranslation } from "react-i18next";
import FirstStep from "./first-step";
import SecondStep from "./second-step";

const RegisterForm = (): JSX.Element => {
    const { t } = useTranslation()
    const [activeStep, setActiveStep] = useState(0)

    return (
        <Stack spacing={2} maxWidth={552} padding={5}>
            <Stack direction="row" spacing={2}>
                <Typography sx={{
                    background: "white",
                    boxShadow: 10,
                    width: 30,
                    height: 30,
                    textAlign: "center",
                    borderRadius: "50%",
                }}>
                    {
                        activeStep + 1
                    }
                </Typography>
                <Typography>
                    {t("step_of", {
                        current: activeStep + 1,
                        total: 2
                    })}
                </Typography>
            </Stack>
            {
                activeStep === 0 ?
                    <FirstStep activeStep={activeStep} setActiveStep={setActiveStep} /> :
                    <SecondStep activeStep={activeStep} setActiveStep={setActiveStep} />
            }
        </Stack>
    )
}

export default RegisterForm
import { Alert, Box, Button, Stack } from "@mui/material";
import { useCompanyProfile } from "@/store/company-profile-provider/hooks";
import { Dispatch, JSX, SetStateAction } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";
import { UI } from "./second-step-ui";
import UIRender from "@/components/core/ui-render";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";

interface StepProps {
    activeStep: number, setActiveStep: Dispatch<SetStateAction<number>>
}

const defaultValues = {
    website: "",
    description: "",
    naics_codes: ""
}

const schema = zod.object({
    website: zod.string().min(1, { message: "company_name_is_required" }),
    description: zod.string().min(1, { message: "description_is_required" }),
    naics_codes: zod.string().min(1, { message: "naics_codes_is_required" }),
});

const SecondStepForm = ({ activeStep, setActiveStep }: StepProps): JSX.Element => {
    const navigate = useNavigate()
    const { loading, updateCompanyProfile } = useCompanyProfile()
    const { t } = useTranslation()
    const {
        control,
        handleSubmit,
        setError,
        formState: { errors },
        setValue
    } = useFormContext()

    const backAction = () => {
        if (activeStep > 0) {
            setActiveStep(activeStep - 1)
        }
    }

    const generateDescriptionAndNAICS = () => {
        setValue("description", "Hello")
        setValue("naics_codes", "1")
    }

    const onAction = (action: string) => {
        switch (action) {
            case "generate_description_and_naics":
                generateDescriptionAndNAICS()
                break;
            default:
                break;
        }
    }

    const onSubmit = (values: any) => {
        updateCompanyProfile({
            website: values.website,
            description: values.description,
            naics_codes: values.naics_codes.split(",").map((code: string) => Number(code.trim()))
        }, (result) => {
            if (result.err) {
                setError("root", { type: "server", message: result.err });
            } else {
                navigate("/dashboard")
            }
        })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
                <Stack spacing={2}>
                    {
                        UI.map((item) => {
                            return (
                                <Box key={item.name} mt={2}>
                                    <UIRender control={control} item={item} errors={errors} onAction={onAction} />
                                </Box>
                            )
                        })
                    }
                </Stack>
                {errors.root ? <Alert color="error">{errors.root.message}</Alert> : null}
                <Box textAlign="right">
                    <Button disabled={loading}
                        variant="contained"
                        sx={{
                            color: "black",
                            background: "white",
                            borderColor: "white"
                        }}
                        onClick={backAction}>
                        {t("back")}
                    </Button>
                    <Button disabled={loading} type="submit" variant="contained" sx={{ marginLeft: 1 }}>
                        {t("finish_setup")}
                    </Button>
                </Box>
            </Stack>
        </form>
    )
}

const SecondStep = ({ activeStep, setActiveStep }: StepProps): JSX.Element => {
    const { companyProfile } = useCompanyProfile()
    return (
        <FormProvider option={{
            defaultValues: companyProfile ? {
                website: companyProfile.website,
                description: companyProfile.description,
                naics_codes: companyProfile.naics_codes.join(",")
            } : defaultValues,
            resolver: zodResolver(schema)
        }}>
            <SecondStepForm activeStep={activeStep} setActiveStep={setActiveStep} />
        </FormProvider>
    )
}

export default SecondStep
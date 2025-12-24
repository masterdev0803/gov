import { Alert, Box, Button, Stack } from "@mui/material";
import { useCompanyProfile } from "@/store/company-profile-provider/hooks";
import { Dispatch, JSX, SetStateAction } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";
import { UI } from "./first-step-ui";
import UIRender from "@/components/core/ui-render";
import { useTranslation } from "react-i18next";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";

interface StepProps {
    activeStep: number, setActiveStep: Dispatch<SetStateAction<number>>
}

const defaultValues = {
    company_name: "",
    company_address: "",
    region: "",
    uei: "",
    cage_code: "",
}

const schema = zod.object({
    company_name: zod.string().min(1, { message: "company_name_is_required" }),
    company_address: zod.string().min(1, { message: "company_name_is_required" }),
    region: zod.string().min(1, { message: "company_name_is_required" }),
    uei: zod.string().min(1, { message: "company_name_is_required" }),
    cage_code: zod.string().min(1, { message: "company_name_is_required" }),
});

const FirstStepForm = ({ activeStep, setActiveStep }: StepProps): JSX.Element => {
    const { companyProfile, loading, updateCompanyProfile } = useCompanyProfile()
    const { t } = useTranslation()
    const {
        control,
        handleSubmit,
        formState: { errors },
        setError
    } = useFormContext()
    const onSubmit = (values: any) => {
        if (companyProfile && !loading) {
            updateCompanyProfile(values, (result) => {
                if (result.err) {
                    setError("root", { message: result.err })
                } else {
                    setActiveStep(activeStep + 1)
                }
            })
        }
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
                <Stack spacing={2}>
                    {
                        UI.map((item) => {
                            return (
                                <Box key={item.name}>
                                    <UIRender control={control} item={item} errors={errors} />
                                </Box>
                            )
                        })
                    }
                </Stack>
                {errors.root ? <Alert color="error">{errors.root.message}</Alert> : null}
                <Box textAlign="right">
                    <Button disabled={loading} type="submit" variant="contained">
                        {t("save_and_next")}
                    </Button>
                </Box>
            </Stack>
        </form>
    )
}

const FirstStep = ({ activeStep, setActiveStep }: StepProps): JSX.Element => {
    const { companyProfile } = useCompanyProfile()
    return (
        <FormProvider option={{
            defaultValues: companyProfile ? {
                company_name: companyProfile.company_name,
                company_address: companyProfile.company_address,
                region: companyProfile.region,
                uei: companyProfile.uei,
                cage_code: companyProfile.cage_code,
            } : defaultValues,
            resolver: zodResolver(schema)
        }}>
            <FirstStepForm activeStep={activeStep} setActiveStep={setActiveStep} />
        </FormProvider>
    )
}

export default FirstStep
import { Alert, Box, Button, Stack } from "@mui/material";
import { useCompanyProfile } from "@/store/company-profile-provider/hooks";
import { JSX, useCallback } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";
import UIRender from "@/components/core/ui-render";
import { useTranslation } from "react-i18next";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";
import { UI } from "./business-description-ui";
import { toast } from "react-toastify";

const defaultValues = {
    website: "",
    description: "",
    naics_codes: ""
}

const schema = zod.object({
    website: zod.string().min(1, { message: "website_is_required" }),
    description: zod.string().min(1, { message: "description_is_required" }),
    naics_codes: zod.string().min(1, { message: "naics_codes_is_required" }),
});

const BusinessDescriptionForm = (): JSX.Element => {
    const { companyProfile, loading, updateCompanyProfile } = useCompanyProfile()
    const { t } = useTranslation()
    const {
        control,
        handleSubmit,
        setError,
        formState: { errors },
        reset,
        setValue
    } = useFormContext()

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
                toast.success(t("business_description_updated_successfully"))
            }
        })
    }

    const onCancel = useCallback(() => {
        if (companyProfile) {
            reset({
                website: companyProfile.website,
                description: companyProfile.description,
                naics_codes: Array.isArray(companyProfile.naics_codes) ? companyProfile.naics_codes.join(",") : companyProfile.naics_codes
            })
        }
    }, [companyProfile, reset])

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
                        type="button"
                        variant="contained"
                        sx={{
                            color: "black",
                            background: "white",
                            borderColor: "white"
                        }}
                        onClick={onCancel}>
                        {t("cancel")}
                    </Button>
                    <Button disabled={loading} type="submit" variant="contained" sx={{ marginLeft: 1 }}>
                        {t("update_profile")}
                    </Button>
                </Box>
            </Stack>
        </form>
    )
}

const BusinessDescription = (): JSX.Element => {
    const { companyProfile } = useCompanyProfile()
    return (
        <FormProvider option={{
            defaultValues: companyProfile ? {
                website: companyProfile.website,
                description: companyProfile.description,
                naics_codes: Array.isArray(companyProfile.naics_codes) ? companyProfile.naics_codes.join(",") : companyProfile.naics_codes
            } : defaultValues,
            resolver: zodResolver(schema)
        }}>
            <BusinessDescriptionForm />
        </FormProvider>
    )
}

export default BusinessDescription
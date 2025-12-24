import { FormProvider } from "@/context/form-provider/provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, Stack } from "@mui/material";
import { JSX } from "react";
import { UI } from "./profile-information-ui";
import UIRender from "@/components/core/ui-render";
import { useCompanyProfile } from "@/store/company-profile-provider/hooks";
import { z as zod } from "zod";
import { useTranslation } from "react-i18next";
import { useFormContext } from "@/context/form-provider/hooks";
import { toast } from "react-toastify";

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

const ProfileInformationForm = (): JSX.Element => {
    const { companyProfile, loading, updateCompanyProfile } = useCompanyProfile()
    const { t } = useTranslation()
    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        reset
    } = useFormContext()
    const onSubmit = (data: any) => {
        if (companyProfile && !loading) {
            updateCompanyProfile(data, (result) => {
                if (result.err) {
                    setError("root", { message: result.err })
                } else {
                    toast.success(t("company_profile_updated_successfully"))
                }
            })
        }
    }
    const onCancel = () => {
        reset(companyProfile)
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
                    <Button disabled={loading} variant="text" onClick={onCancel}>
                        {t("cancel")}
                    </Button>
                    <Button disabled={loading} type="submit" variant="contained" sx={{ ml: 2 }}>
                        {t("update_profile")}
                    </Button>
                </Box>
            </Stack>
        </form>
    )
}

const ProfileInformation = (): JSX.Element => {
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
            <ProfileInformationForm />
        </FormProvider>
    )
}

export default ProfileInformation
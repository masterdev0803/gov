import { JSX, useEffect } from "react";
import { FormProvider } from "@/context/form-provider/provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Stack } from "@mui/material";
import { UI } from "./generate-proposal-ui";
import UIRender from "@/components/core/ui-render";
import { useProposal } from "@/store/generate-proposal-provider/hooks";
import { z as zod } from "zod";
import { useTranslation } from "react-i18next";
import { useFormContext } from "@/context/form-provider/hooks";
import { toast } from "react-toastify";
import { useAuth } from "@/auth/hooks";
import Spinner from "../core/spinner";
import { uploadFile } from "@/model/media/model";

const defaultValues = {
    full_name: "",
    email: "",
    country: "",
    phone_number: "",
    title: "",
    company: "",
    department: "",
    avatar_id: undefined,
};

const schema = zod.object({
    full_name: zod.string().min(1, { message: "full_name_is_required" }),
    email: zod.string().min(1, { message: "email_is_required" }),
    country: zod.string().min(1, { message: "country_is_required" }),
    phone_number: zod.string().min(1, { message: "phone_is_required" }),
    title: zod.string().min(1, { message: "title_is_required" }),
    company: zod.string().min(1, { message: "company_is_required" }),
    department: zod.string().min(1, { message: "department_is_required" }),
    avatar_id: zod.instanceof(File).optional().or(zod.string())
});

const GenerateProposal = (): JSX.Element => {
    const { auth } = useAuth();
    const { setting, loading, updatebasicDetail } = useProposal();
    const { t } = useTranslation();
    const {
        control,
        handleSubmit,
        formState: { errors },
        reset
    } = useFormContext();

    const onCancel = () => {
        reset(setting || defaultValues);
    };

    const onSubmit = (data: any) => {
        console.log(data.avatar_id, data.avatar_id instanceof File)
        if (data.avatar_id instanceof File) {
            uploadFile(data.avatar_id).then(response => {
                if (response.length > 0) {
                    updatebasicDetail(
                        {
                            ...data,
                            documentId: setting?.documentId,
                            avatarId: response[0].id
                        },
                        auth?.user?.id
                    );
                    toast.success(t("update_successfully"));
                }
            }).catch((error) => {
                console.error(error);
            });
        } else {
            updatebasicDetail(
                {
                    ...data,
                    documentId: setting?.documentId,
                    avatarId: undefined
                },
                auth?.user?.id
            );
            toast.success(t("update_successfully"));
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
                <Stack spacing={2}>
                    {UI.map((item) => (
                        <Box key={item.name || item.type}>
                            <UIRender
                                control={control}
                                item={item}
                                errors={errors}
                            />
                        </Box>
                    ))}
                </Stack>
                <Box textAlign="right">
                    <Button
                        variant="text"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        {t("cancel")}
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{ ml: 2 }}
                        disabled={loading}
                    >
                        {t("save_changes")}
                    </Button>
                </Box>
            </Stack>
            <Spinner loading={loading} />
        </form>
    );
};

const GenerateProposalForm = (): JSX.Element => {
    const { auth } = useAuth();
    const { setting, loading, fetchBasicDetail } = useProposal();

    useEffect(() => {
        const userId = auth?.user?.id;
        if (userId && !setting && !loading) {
            fetchBasicDetail(userId);
        }
    });
    if (setting) {
        return (
            <FormProvider
                option={{
                    defaultValues: setting ? {
                        full_name: setting.full_name,
                        email: setting.email,
                        country: setting.country,
                        phone_number: setting.phone_number,
                        title: setting.title,
                        company: setting.company,
                        department: setting.department,
                        avatar_id: setting.avatarId,
                    } : defaultValues,
                    resolver: zodResolver(schema)
                }}
            >
                <GenerateProposal />
            </FormProvider>
        );
    } else {
        return <Spinner loading={true} />
    }
};
export default GenerateProposalForm;

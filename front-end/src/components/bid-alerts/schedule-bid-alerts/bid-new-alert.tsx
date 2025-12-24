import { Box, Button, Stack } from "@mui/material"
import { UI } from "./new-bid-alert-ui"
import UIRender from "../../core/ui-render"
import { useFormContext } from "@/context/form-provider/hooks";
import { FormProvider } from "@/context/form-provider/provider";
import { z as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useBidAlert } from "@/store/bid-alert-provider/hook";
import { toast } from "react-toastify";
import { useAuth } from "@/auth/hooks";

const defaultValues = {
    search_query: ``,
    frequency: "realtime",
    notice_type: "justification"
}

const schema = zod.object({
    search_query: zod.string().min(1, { message: "search query is required" }),
    frequency: zod.string().min(1, { message: "frequency is required" }),
    notice_type: zod.string().min(1, { message: "notice type is required" }),
});

const BidNewAlertForm = ({ onclose }: any) => {
    const { control, formState: { errors }, handleSubmit } = useFormContext();
    const { t } = useTranslation();
    const { createBidAlertData } = useBidAlert();
    const { auth } = useAuth();

    const onSubmit = (data: any) => {
        if (data.search_query == ``) {
            toast.warning(t('You must input your search query'));
        } else {
            data.active = false;
            const userId = auth?.user?.id
            data.userId = userId;
            createBidAlertData(data);
            onclose();
            setTimeout(() => {
                window.location.href = "/dashboard/bid-alerts/schedule-new-alert";
            }, 1000);
        }
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack padding={3}>
                {
                    UI.map((item: any) => {
                        return (
                            <UIRender
                                key={item.name}
                                control={control}
                                errors={errors}
                                item={item}
                            />
                        )
                    })
                }
            </Stack>
            <Box paddingLeft={3}>
                <Button type="submit" variant="contained">{t('create_bid_alert')}</Button>
            </Box>
        </form>
    )
}

export const BidNewAlert = ({ onModalClose }: any) => {
    return (
        <FormProvider option={{ defaultValues: defaultValues, resolver: zodResolver(schema) }}>
            <BidNewAlertForm onclose={onModalClose} />
        </FormProvider>
    )
}
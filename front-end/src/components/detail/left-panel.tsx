import { JSX, useState } from "react";
import { Box, Card, CardContent, Divider, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { UI } from "./left-panel-ui";
import UIRender from "../core/ui-render";
import { z as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TopTabs } from "./detail-top-tabs";
import { BottomTabs } from "./detail-bottom-tabs";
import { DetailOpportunity } from "@/lib/gsa/type";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";

const defaultValues = {
    top_tabs: 0,
    bottom_tabs: 0
}

const schema = zod.object({
    top_tabs: zod.number(),
    bottom_tabs: zod.number()
})

const LeftPanelForm = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { t } = useTranslation()
    const { control, handleSubmit, formState: { errors } } = useFormContext()
    const [topTab, setTopTab] = useState(0)
    const [bottomTab, setBottomTab] = useState(0)

    const onSubmit = (values: any) => {
        setTopTab(values.top_tabs)
        setBottomTab(values.bottom_tabs)
    }

    const onCustomSubmit = () => {
        handleSubmit(onSubmit)()
    }

    const TopTabComponent = TopTabs[topTab];
    const BottomTabComponent = BottomTabs[bottomTab];

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Card>
                <CardContent>
                    <Stack divider={<Divider />}>
                        <Stack spacing={1} padding={2}>
                            <Typography variant="h5">
                                {t("human_centered_design")}
                            </Typography>
                            <Typography variant="body2">
                                {t("building_technologies_and_ideas_that_move_us_as_the_leaders_in_augmented_reality")}
                            </Typography>
                            <Typography sx={{
                                bgcolor: "var(--mui-palette-primary-200)",
                                padding: "5px 10px",
                                borderRadius: "12px",
                                width: "fit-content"
                            }}>
                                {opportunity?.type}
                            </Typography>
                        </Stack>
                        <Stack>
                            {
                                UI.slice(0, 1).map((item) => {
                                    return <Box key={item.name}>
                                        <UIRender control={control} item={item} errors={errors} onSubmit={onCustomSubmit} />
                                    </Box>
                                })
                            }
                        </Stack>
                        {
                            opportunity ?
                                <Box width="800px">
                                    <TopTabComponent opportunity={opportunity} />
                                </Box> :
                                undefined
                        }
                        <Stack>
                            {
                                UI.slice(1, 2).map((item) => {
                                    return <Box key={item.name}>
                                        <UIRender control={control} item={item} errors={errors} onSubmit={onCustomSubmit} />
                                    </Box>
                                })
                            }
                        </Stack>
                        {
                            opportunity ?
                                <Box width="800px" sx={{ padding: "12px 0px" }}>
                                    <BottomTabComponent opportunity={opportunity} />
                                </Box> :
                                undefined
                        }
                    </Stack>
                </CardContent>
            </Card>
        </form>
    )
}

const LeftPanel = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <FormProvider option={{
            defaultValues,
            resolver: zodResolver(schema)
        }}>
            <LeftPanelForm opportunity={opportunity} />
        </FormProvider>
    )
}

export default LeftPanel
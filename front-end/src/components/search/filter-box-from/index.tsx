import { Box, Button, Stack, Typography } from "@mui/material";
import { JSX, useState } from "react";
import { UI } from "./filter-box-ui";
import UIRender from "@/components/core/ui-render";
import { Control, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Funnel } from "@phosphor-icons/react/dist/ssr/Funnel";
import FilterDrawer from "@/components/search/filter-drawer-form";

const FilterBox = ({ control, errors }: { control: Control<any>, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    const [openDrawer, setOpenDrawer] = useState(false)
    const handleOpenDrawer = (open: boolean) => {
        setOpenDrawer(open)
    }
    return (
        <Box sx={{
            bgcolor: "var(--mui-palette-neutral-50)",
            borderRadius: "20px",
            boxShadow: "var(--mui-shadows-4)",
            borderTop: "1px solid var(--mui-palette-divider)"
        }}>
            {
                UI.slice(0, 1).map((item) => {
                    return (
                        <Box key={item.name} sx={{ flexGrow: 1, borderBottom: 1, borderColor: "var(--mui-palette-divider)" }} pl={4}>
                            <UIRender control={control} item={item} errors={errors} />
                        </Box>
                    )
                })
            }
            <Stack direction="row" sx={{ padding: "16px 24px" }} >
                {
                    UI.slice(1).map((item) => {
                        return (
                            <Box key={item.name} sx={{ flexGrow: 1 }}>
                                <UIRender control={control} item={item} errors={errors} />
                            </Box>
                        )
                    })
                }
                <Box display="flex" justifyContent="center" ml={1} alignItems="center">
                    <Typography>
                        {` | ${t("clear_filters")}`}
                    </Typography>
                    <Box ml={1}>
                        <Button variant="contained" startIcon={<Funnel />} onClick={() => { handleOpenDrawer(true) }}>
                            {t("filter")}
                        </Button>
                    </Box>
                </Box>
            </Stack>
            <FilterDrawer control={control} errors={errors} open={openDrawer} onClose={handleOpenDrawer} />
        </Box>
    )
}

export default FilterBox
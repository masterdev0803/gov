import { Box, Button, Chip, Divider, Drawer, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { X } from "@phosphor-icons/react/dist/ssr/X";
import UIRender from "@/components/core/ui-render";
import { UI } from "./filter-drawer-from-ui";
import { Control, FieldErrors } from "react-hook-form";

const FilterDrawer = ({ control, errors, open, onClose }: { control: Control<any>, errors: FieldErrors<any>, open: boolean, onClose: (open: boolean) => void }): JSX.Element => {
    const { t } = useTranslation()
    const handleClose = () => {
        onClose(false)
    }
    return (
        <Drawer
            anchor="right"
            PaperProps={{
                sx: {
                    "--MobileNav-background": "transparent",
                    "--MobileNav-color": "var(--mui-palette-common-white)",
                    "--MobileNav-width": "600px",
                    boxShadow: "none",
                    bgcolor: "var(--MobileNav-background)",
                    color: "var(--MobileNav-color)",
                    display: "flex",
                    flexDirection: "column",
                    maxWidth: "100%",
                    width: "var(--MobileNav-width)",
                    zIndex: "var(--MobileNav-zIndex)",
                    scrollbarWidth: "none",
                    padding: "10px",
                    "&::-webkit-scrollbar": { display: "none" }
                }
            }}
            open={open}
            onClose={handleClose}>
            <Stack
                sx={{
                    bgcolor: "var(--mui-palette-common-white)",
                    borderRadius: "20px",
                    paddingBottom: "80px"
                }}
                gap={1}
            >
                <Stack direction="row" sx={{ flexGrow: 1, color: "var(--mui-palette-neutral-900)", padding: "32px 24px 16px 24px" }} spacing={1}>
                    <Typography sx={{ flexGrow: 1 }}>
                        {t("filter_results")}
                    </Typography>
                    <Chip label={t("esc")}
                        sx={{
                            bgcolor: "var(--mui-palette-neutral-100)",
                            color: "var(--mui-palette-neutral-900)"
                        }} />
                    <Button variant="text" sx={{ color: "var(--mui-palette-neutral-900)" }} onClick={handleClose}>
                        <X />
                    </Button>
                </Stack>
                <Stack gap={1} divider={<Divider />}>
                    {
                        UI.map((item: any) => {
                            return (
                                <Box key={item.name} sx={{ padding: "0px 24px" }}>
                                    <UIRender control={control} item={item} errors={errors} />
                                </Box>
                            )
                        })
                    }
                </Stack>
                <Divider />
            </Stack>
        </Drawer>
    )
}

export default FilterDrawer
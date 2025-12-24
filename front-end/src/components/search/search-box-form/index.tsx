import { Box, Button, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { UI } from "./search-box-ui";
import UIRender from "@/components/core/ui-render";
import { Control, FieldErrors } from "react-hook-form";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";



const SearchBox = ({ control, errors, isPending }: { control: Control<any>, errors: FieldErrors<any>, isPending: boolean }): JSX.Element => {
    const { t } = useTranslation()

    return (
        <Box sx={{
            bgcolor: "var(--mui-palette-primary-main)",
            padding: "64px 32px",
            borderRadius: "20px"
        }}>
            <Typography variant="h1" fontSize={36} fontWeight={500} sx={{ color: "var(--mui-palette-primary-contrastText)" }}>
                {`${t("ai_powered_search")} - ${t("find_your_next_gsa_contract_in_seconds")}`}
            </Typography>
            <Typography variant="body2" fontSize={16} fontWeight={500} sx={{ color: "var(--mui-palette-neutral-200)" }} mt={1}>
                {t("leverage_ai_powered_search_to_instantly_discover_relevant_gsa_contracts")}
            </Typography>
            <Stack
                spacing={2}
                sx={{
                    bgcolor: "var(--mui-palette-neutral-50)",
                    padding: "24px",
                    borderRadius: "20px",
                    marginTop: "24px"
                }}>
                <Stack
                    direction="row"
                    spacing={2}>
                    {
                        UI.map((item) => {
                            return (
                                <Box key={item.name} sx={{ flexGrow: 1 }}>
                                    <UIRender control={control} item={item} errors={errors} />
                                </Box>
                            )
                        })
                    }
                </Stack>
                <Box textAlign="left">
                    <Button disabled={isPending} type="submit" variant="contained" startIcon={<MagnifyingGlass />}>
                        {t("search")}
                    </Button>
                </Box>
            </Stack>
        </Box>
    )
}

export default SearchBox
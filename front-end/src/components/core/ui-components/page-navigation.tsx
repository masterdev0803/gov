import { Box, Button, FormControl, FormHelperText, MenuItem, Select, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const PageNavigation = ({ control, item, errors, onSubmit }: { control: Control, item: any, errors: FieldErrors<any>, onSubmit?: any }): JSX.Element => {
    const { t } = useTranslation()
    const error: any = errors[item.name]
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                const onSelectChange = (e: any) => {
                    field.onChange({
                        target: {
                            value: {
                                ...field.value,
                                value: 1,
                                option: e.target.value
                            }
                        }
                    })
                    if (onSubmit) {
                        onSubmit()
                    }
                }
                const onPreHandle = () => {
                    const value = field.value.value - 1;
                    if (value > 0) {
                        field.onChange({
                            target: {
                                value: {
                                    ...field.value,
                                    value
                                }
                            }
                        })
                        if (onSubmit) {
                            onSubmit()
                        }
                    }
                }
                const onNextHandle = () => {
                    const value = field.value.value + 1;
                    if (value * field.value.option < field.value.total) {
                        field.onChange({
                            target: {
                                value: {
                                    ...field.value,
                                    value
                                }
                            }
                        })
                        onSubmit()
                    }
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="end">
                            <Stack direction="row" gap={2} sx={{ justifyContent: "end", alignItems: "center" }}>
                                <Stack direction="row" gap={1} sx={{ justifyContent: "center", alignItems: "center" }}>
                                    <Typography sx={{ color: "var(--mui-palette-neutral-400)" }}>
                                        {t(item.label)}:
                                    </Typography>
                                    <Select
                                        variant="standard"
                                        value={field.value.option}
                                        onChange={onSelectChange}>
                                        {
                                            item.options.map((option: { label: string, value: number }) => {
                                                return (
                                                    <MenuItem key={option.value} value={option.value}>
                                                        {t(option.label)}
                                                    </MenuItem>
                                                )
                                            })
                                        }
                                    </Select>
                                </Stack>
                                <Stack direction="row" sx={{ justifyContent: "center", alignItems: "center" }}>
                                    <Button sx={{ minWidth: "100px", color: "var(--mui-palette-neutral-800)" }}
                                        onClick={onPreHandle}>
                                        {t("previous")}
                                    </Button>
                                    <Button sx={{ minWidth: "100px", color: "var(--mui-palette-neutral-800)" }}
                                        onClick={onNextHandle}>
                                        {t("next")}
                                    </Button>
                                </Stack>
                            </Stack>
                            {
                                error ? Object.keys(error).map((item) => {
                                    return (
                                        <FormHelperText key={item}>{t(String(error[item]?.message))}</FormHelperText>
                                    )
                                }) : <></>
                            }
                        </Box>
                    </FormControl>
                )
            }} />
    )
}

export default PageNavigation
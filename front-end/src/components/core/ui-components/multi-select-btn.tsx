import { Box, Button, FormControl, FormHelperText, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const MultiSelectBtn = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                const handleClick = (isDelete: boolean, value: string) => {
                    if (isDelete) {
                        field.onChange({
                            target: {
                                value: field.value.filter((it: string) => it !== value)
                            }
                        })
                    } else {
                        field.onChange({
                            target: {
                                value: [
                                    ...field.value,
                                    value
                                ]
                            }
                        })
                    }
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Stack direction="row" gap={1}>
                            <Stack direction="row" sx={{ flexGrow: 1 }} gap={1}>
                                {
                                    item.options.map((option: { value: string, label: string }) => {
                                        const isSelect = field.value.find((it: string) => it === option.value)
                                        const alpha = isSelect ? 900 : 400
                                        return (
                                            <Button key={option.value} sx={{ border: `1px solid var(--mui-palette-neutral-${alpha})`, color: `var(--mui-palette-neutral-${alpha})` }}
                                                onClick={() => {
                                                    handleClick(isSelect, option.value)
                                                }}>
                                                {t(option.label)}
                                            </Button>
                                        )
                                    })
                                }
                            </Stack>
                            <Box display="flex" justifyContent="center" alignItems="center">
                                <Typography textAlign="center" sx={{ color: "var(--mui-palette-neutral-500)" }}>
                                    {`${field.value.length} ${t("selected")}`}
                                </Typography>
                            </Box>
                        </Stack>
                        {
                            errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default MultiSelectBtn
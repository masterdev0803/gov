import { Button, FormControl, FormHelperText, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const OneSeleectBtn = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()

    return (
        <Controller control={control}
            name={item.name}
            render={({ field }) => {
                const handleClick = (value: string) => {
                    field.onChange({
                        target: {
                            value
                        }
                    })
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Typography variant="body2" sx={{ color: "var(--mui-palette-neutral-900)", fontWeight: "bold" }}>
                            {t(item.label)}
                        </Typography>
                        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ padding: "12px 0px" }}>
                            {
                                item.options.map((option: { value: string, label: string }) => {
                                    const isSelect = field.value === option.value
                                    const bgcolor = isSelect ? "var(--mui-palette-primary-400)" : "var(--mui-palette-primary-100)"
                                    const hover_bgcolor = isSelect ? "var(--mui-palette-primary-main)" : "var(--mui-palette-primary-200)"
                                    const color = isSelect ? "var(--mui-palette-common-white)" : "var(--mui-palette-primary-700)"
                                    return (
                                        <Button
                                            key={option.value}
                                            variant="outlined"
                                            sx={{
                                                color,
                                                bgcolor,
                                                border: "none",
                                                "&:hover": {
                                                    bgcolor: hover_bgcolor
                                                }
                                            }}
                                            onClick={() => {
                                                if (!isSelect) {
                                                    handleClick(option.value)
                                                }
                                            }}>
                                            {t(option.label)}
                                        </Button>
                                    )
                                })
                            }
                        </Stack>
                        {
                            errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default OneSeleectBtn
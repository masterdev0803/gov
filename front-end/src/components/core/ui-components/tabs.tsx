import { FormControl, FormHelperText, Tab, Tabs } from "@mui/material";
import { JSX, SyntheticEvent } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const TabUI = ({ control, item, errors, onSubmit }: { control: Control<any>, item: any, errors: FieldErrors<any>, onSubmit?: any }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                const handleChange = (_: SyntheticEvent, v: number) => {
                    field.onChange({
                        target: {
                            value: v
                        }
                    })
                    if (onSubmit) {
                        onSubmit()
                    }
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Tabs {...field} value={field.value} onChange={handleChange}>
                            {
                                item.options.map((option: { value: string, label: string }) => {
                                    return (
                                        <Tab key={option.value} label={t(option.label)} />
                                    )
                                })
                            }
                        </Tabs>
                        {
                            errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default TabUI
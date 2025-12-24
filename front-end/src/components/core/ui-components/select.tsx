import { FormControl, InputLabel, Select, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Option } from "./option";
import { useTranslation } from "react-i18next";

const SelectUI = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => (
                <FormControl error={Boolean(errors[item.name])} fullWidth>
                    <InputLabel sx={{ fontWeight: "bold" }}>{t(item.label)}</InputLabel>
                    <Select {...field}>
                        {
                            item.options.map((option: { value: string, label: string }) => {
                                return (
                                    <Option key={option.value} value={option.value}>
                                        {
                                            t(option.label)
                                        }
                                    </Option>
                                )
                            })
                        }
                    </Select>
                    <Typography paddingLeft={2} paddingBottom={2} color="#667085">{item.comment}</Typography>
                </FormControl>
            )} />
    )
}

export default SelectUI
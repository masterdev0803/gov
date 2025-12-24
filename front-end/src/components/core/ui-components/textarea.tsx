import { FormControl, FormHelperText, InputLabel, OutlinedInput, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const TextAreaUI = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => (
                <FormControl error={Boolean(errors[item.name])} fullWidth>
                    <InputLabel sx={{ fontWeight: "bold" }}>{t(item.label)}</InputLabel>
                    <Typography variant="body2">{t(item.description)}</Typography>
                    <OutlinedInput {...field} multiline rows={4} />
                    {
                        errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                    }
                </FormControl>
            )}>

        </Controller>
    )
}

export default TextAreaUI
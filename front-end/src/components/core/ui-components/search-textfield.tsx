import { Box, FormControl, FormHelperText, InputLabel, OutlinedInput } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";

const SearchTextField = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <InputLabel>{t(item.label)}</InputLabel>
                        <OutlinedInput {...field} placeholder={t(item.placeholder)} startAdornment={<Box mr={1}><MagnifyingGlass /></Box>} />
                        {
                            errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default SearchTextField
import { Autocomplete, Box, Chip, FormControl, FormHelperText, TextField } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";

const SearchAutoTextField = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
    const { t } = useTranslation()
    const error = errors[item.name] as any;
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                const value = item.multiple ? item.options.filter((option: { value: any, label: string }) => field.value.find((val: any) => val === option.value)) : item.options.find((option: { value: any, label: string }) => option.value == field.value)
                const handleChange = (_: any, v: { value: any, label: string } | { value: any, label: string }[] | null) => {
                    const value = v ? Array.isArray(v) ? v.map((it) => it.value) : v.value : ""
                    field.onChange({
                        target: {
                            value
                        }
                    })
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Autocomplete
                            value={value || ""}
                            onChange={handleChange}
                            multiple={item.multiple}
                            options={item.options}
                            getOptionLabel={(option: { value: any, label: string }) => t(option.label)}
                            renderTags={item.multiple ? (value, getTagProps) => value.map((option: { value: any, label: string }, index: number) => {
                                const { key, ...tags } = getTagProps({ index })
                                return (
                                    <Box key={key}>
                                        <Chip
                                            {...tags}
                                            label={option.label}
                                            sx={{
                                                backgroundColor: "var(--mui-palette-primary-100)",
                                                color: "var(--mui-palette-primary-main)",
                                                "&:hover": {
                                                    color: "var(--mui-palette-primary-400)",
                                                },
                                                "& .MuiChip-deleteIcon:hover": {
                                                    color: "var(--mui-palette-primary-400)",
                                                }
                                            }} />
                                    </Box>
                                )
                            }) : undefined}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    label={t(item.label)}
                                    placeholder={t(item.placeholder)}
                                />
                            )} />
                        {
                            error ?
                                item.multiple ?
                                    error.length > 0 ? <FormHelperText>{t(String(error[0]?.message))}</FormHelperText> : <></>
                                    : <FormHelperText>{t(String(error.message))}</FormHelperText>
                                : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default SearchAutoTextField
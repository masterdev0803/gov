import { Autocomplete, Box, Chip, FormControl, FormHelperText, TextField } from "@mui/material";
import { JSX } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { UIProps } from "./types";

const AutoTextField = ({ control, item, errors }: UIProps): JSX.Element => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Autocomplete
                            multiple
                            options={item.options}
                            getOptionLabel={(option: { value: any, label: string }) => t(option.label)}
                            defaultValue={field.value}
                            renderTags={(value, getTagProps) => value.map((option: { value: any, label: string }, index: number) => {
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
                            })}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    label={t(item.label)}
                                    placeholder={t(item.placeholder)}
                                />
                            )} />
                        {
                            errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                        }
                    </FormControl>
                )
            }} />
    )
}

export default AutoTextField
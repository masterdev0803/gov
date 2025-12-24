import { Button, FormControl, FormHelperText, InputLabel, OutlinedInput, Typography } from "@mui/material";
import { JSX } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { UITypes } from "../ui-types";
import { useTranslation } from "react-i18next";

const TextFieldUI = ({ control, item, errors, onAction }: { control: Control<any>, item: any, errors: FieldErrors<any>, onAction?: (action: string) => void }): JSX.Element => {
    const { t } = useTranslation()
    const EndAdornment = () => {
        switch (item.type) {
            case UITypes.TEXTFIELD_BUTTON:
                return <Button
                    variant="contained"
                    sx={{
                        margin: "5px 0px",
                        minWidth: "fit-content"
                    }}
                    onClick={() => {
                        if (onAction) {
                            onAction(item.action_name)
                        }
                    }}>
                    {
                        t(item.action_label)
                    }
                </Button>
        }
        return (<></>)
    }
    return (
        <Controller control={control}
            name={item.name}
            render={({ field }) => (
                <FormControl error={Boolean(errors[item.name])} fullWidth>
                    <InputLabel sx={{ fontWeight: "bold" }}>{t(item.label)}</InputLabel>
                    {
                        item.description ? <Typography variant="body2">{t(item.description)}</Typography> : null
                    }
                    <OutlinedInput {...field} placeholder={t(item.placeholder) || ""} endAdornment={<EndAdornment />} />
                    {
                        errors[item.name] ? <FormHelperText>{t(String(errors[item.name]?.message))}</FormHelperText> : <></>
                    }
                    <Typography paddingLeft={2} paddingBottom={2} color="#667085">{item.comment}</Typography>
                </FormControl>
            )}>

        </Controller>
    )
}

export default TextFieldUI
import { Controller } from "react-hook-form"
import { UIProps } from "./types"
import { Button, FormControl, Stack, Typography } from "@mui/material"
import Dropzone from "react-dropzone";
import { useTranslation } from "react-i18next";

const FileUpload = ({ control, errors, item }: UIProps) => {
    const { t } = useTranslation()
    return (
        <Controller
            control={control}
            name={item.name}
            render={({ field }) => {
                const file = field.value;
                const onDrop = (files: File[]) => {
                    if (files.length > 0) {
                        field.onChange({
                            target: {
                                value: files[0]
                            }
                        })
                    }
                }
                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Stack>
                            <Typography>
                                {t(item.label)}
                            </Typography>
                            <Typography>
                                {t(item.placeholder)}
                            </Typography>
                            <Dropzone onDrop={onDrop} multiple={false}>
                                {
                                    ({ getRootProps, getInputProps }: { getRootProps: any, getInputProps: any }) => {
                                        return (
                                            <Stack
                                                {...getRootProps()}
                                                direction="row"
                                                justifyContent="flex-start"
                                                alignItems="center"
                                                sx={{
                                                    border: "1px solid var(--mui-palette-neutral-100)",
                                                    borderRadius: "8px",
                                                    padding: 1,
                                                    gap: 1
                                                }}>
                                                <input {...getInputProps()} />
                                                <Button variant="contained">
                                                    {t("choose_file")}
                                                </Button>
                                                <Typography>
                                                    {file ? file.name : t(item.placeholder)}
                                                </Typography>
                                            </Stack>
                                        )
                                    }
                                }
                            </Dropzone>
                        </Stack>
                    </FormControl>
                )
            }} />
    )
}

export default FileUpload
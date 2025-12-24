import { Controller } from "react-hook-form"
import { UIProps } from "./types"
import { Button, FormControl, Stack, Avatar, Typography } from "@mui/material"
import Dropzone from "react-dropzone";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";

const MAX_FILE_SIZE_MB = 5;
const AVATAR_MIN_WIDTH = 400;
const AVATAR_MIN_HEIGHT = 400;

const AvatarUpload = ({ control, errors, item }: UIProps) => {
    const { t } = useTranslation()
    const dropzoneRef = useRef<any>(null);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const triggerFileInput = () => {
        dropzoneRef.current?.open();
    };

    useEffect(() => {
        // Clean up the object URL when the component unmounts
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    return (
        <Controller
            control={control}
            name={item.name}
            rules={{
                validate: {
                    fileSize: (file: File) => {
                        if (!file) return true; // Skip validation if no file
                        return file.size <= MAX_FILE_SIZE_MB * 1024 * 1024 ||
                            t('avatar_id.file_too_large', { maxSize: MAX_FILE_SIZE_MB });
                    },
                    fileType: (file: File) => {
                        if (!file) return true; // Skip validation if no file
                        return ['image/jpeg', 'image/png'].includes(file.type) ||
                            t('avatar_id.invalid_file_type');
                    },
                    dimensions: async (file: File) => {
                        if (!file) return true; // Skip validation if no file

                        return new Promise((resolve) => {
                            const img = new Image();
                            const url = URL.createObjectURL(file);
                            img.src = url;

                            img.onload = () => {
                                URL.revokeObjectURL(url);
                                if (img.width < AVATAR_MIN_WIDTH || img.height < AVATAR_MIN_HEIGHT) {
                                    setValidationError(t('avatar_id.invalid_dimensions', {
                                        width: img.width,
                                        height: img.height
                                    }));
                                    resolve(t('avatar_id.invalid_dimensions', {
                                        minWidth: AVATAR_MIN_WIDTH,
                                        minHeight: AVATAR_MIN_HEIGHT
                                    }));
                                } else {
                                    setValidationError(null);
                                    setPreview(url);
                                    resolve(true);
                                }
                            };

                            img.onerror = () => {
                                URL.revokeObjectURL(url);
                                resolve(t('avatar_id.invalid_image'));
                            };
                        });
                    }
                }
            }}
            render={({ field }) => {
                const onDrop = async (acceptedFiles: File[]) => {
                    if (acceptedFiles.length > 0) {
                        const file = acceptedFiles[0];
                        field.onChange(file);
                    }
                };

                return (
                    <FormControl error={Boolean(errors[item.name])} fullWidth>
                        <Stack>
                            <Dropzone
                                ref={dropzoneRef}
                                onDrop={onDrop}
                                multiple={false}
                                accept={{
                                    'image/jpeg': ['.jpeg', '.jpg'],
                                    'image/png': ['.png']
                                }}
                                maxSize={MAX_FILE_SIZE_MB * 1024 * 1024}
                                noClick
                            >
                                {({ getRootProps, getInputProps }) => (
                                    <Stack
                                        {...getRootProps()}
                                        direction="column"
                                        sx={{
                                            border: "1px solid var(--mui-palette-neutral-100)",
                                            borderRadius: "8px",
                                            padding: 1,
                                            gap: 1
                                        }}
                                    >
                                        <input {...getInputProps()} />
                                        <Stack direction="row" gap="32px" padding={1}>
                                            <Avatar
                                                src={preview || (field.value instanceof File ? URL.createObjectURL(field.value) : field.value)}
                                                sx={{ width: 100, height: 100 }}
                                                onClick={triggerFileInput}
                                            />
                                            <Stack>
                                                <Stack sx={{ marginBottom: '10px', fontWeight: '500' }}>
                                                    {t("upload_image")}
                                                </Stack>
                                                <Stack sx={{
                                                    fontWeight: 400,
                                                    fontSize: '12px',
                                                    color: '#667085',
                                                    marginBottom: '15px'
                                                }}>
                                                    {t("min_400x400px_png_or_jpeg")}
                                                </Stack>
                                                <Button
                                                    onClick={triggerFileInput}
                                                    variant="outlined"
                                                    sx={{ textTransform: 'none' }}
                                                >
                                                    {t("upload_file")}
                                                </Button>
                                            </Stack>
                                        </Stack>
                                    </Stack>
                                )}
                            </Dropzone>
                            {(errors[item.name] || validationError) && (
                                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                                    {errors[item.name]?.message?.toString() || validationError}
                                </Typography>
                            )}
                        </Stack>
                    </FormControl>
                );
            }}
        />
    )
}

export default AvatarUpload;
import { DocumentType } from "@/api/sdk/types"
import { useFormContext } from "@/context/form-provider/hooks";
import { FormProvider } from "@/context/form-provider/provider"
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";
import { UI } from "./profile-documents-ui";
import UIRender from "@/components/core/ui-render";
import { Button, IconButton, Menu, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useCompanyProfileDocument } from "@/store/company-document-provider/hook";
import { useAuth } from "@/auth/hooks";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { Folder } from "@phosphor-icons/react/dist/ssr/Folder";
import { DotsThreeVertical } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { CaretUp } from "@phosphor-icons/react/dist/ssr/CaretUp";
import { CaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import Tooltip from '@mui/material/Tooltip';
import { uploadFile } from "@/model/media/model";
import { ProfileDocumentData } from "@/model/profile_document/schema";

const defaultValues = {
    uploadFile: undefined,
    documentType: DocumentType.CAPABILITY_STATEMENT
}

const schema = zod.object({
    uploadFile: zod.any().refine((file) => file instanceof File, { message: "file_is_required" }),
    documentType: zod.nativeEnum(DocumentType, { message: "document_type_is_required" })
})

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    maxWidth: "100%",
    ...theme.applyStyles('dark', {
        backgroundColor: '#1A2027',
    }),
}));

const ProfileDocumentsForm = () => {
    const { auth } = useAuth();
    const [caret, setCaret] = useState({
        status: false,
        type: ""
    });
    const {
        companyProfileDocument,
        loading,
        createCompanyProfileDocument,
        getCompanyProfileDocument,
        deleteCompanyProfileDocument,
        deleteUploadedDocument
    } = useCompanyProfileDocument();
    const { t } = useTranslation();
    const { control, formState: { errors }, handleSubmit } = useFormContext();

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleDelete = (documentId: string, fileId: number) => {
        setAnchorEl(null);
        deleteUploadedDocument(fileId);
        deleteCompanyProfileDocument(documentId);
        setCaret((previous) => ({
            ...previous,
            status: false
        }))
    }

    const onSubmit = (data: any) => {
        uploadFile(data.uploadFile).then((response) => {
            const userId = auth?.user?.id
            if (response.length > 0 && userId) {
                const file = response[0]
                const profileDocument: ProfileDocumentData = {
                    file_name: file.name,
                    file_type: file.ext,
                    document_type: data.documentType,
                    file_size: file.size,
                    file_id: file.id,
                    users_permissions_user: userId
                };
                createCompanyProfileDocument(profileDocument);
                toast.success(t("company_profile_document_successfully"));
            }
        }).catch(error => {
            console.error(error); // Handle upload errors
        });
    }

    const handleCaret = (evt: any) => {
        const type = evt.currentTarget.getAttribute('type');
        setCaret((previous) => ({
            ...previous,
            status: !previous.status,
            type: type
        }));
    }

    const handleCateClick = (evt: any) => {
        evt.stopPropagation();
        const type = evt.currentTarget.getAttribute('id');
        setCaret((previous) => ({
            ...previous,
            status: !previous.status,
            type: type
        }));
    }

    useEffect(() => {
        if (!companyProfileDocument && !loading) {
            getCompanyProfileDocument();
        }
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
                {
                    UI.map((item: any) => {
                        return (
                            <UIRender
                                key={item.name}
                                control={control}
                                errors={errors}
                                item={item}
                            />
                        )
                    })
                }
                <Stack
                    spacing={2}
                    direction="row"
                    sx={{
                        flexDirection: "row",
                        justifyContent: "flex-end"
                    }}>
                    <Button variant="text">
                        {t("cancel")}
                    </Button>
                    <Button type="submit" variant="contained">
                        {t("upload")}
                    </Button>
                </Stack>
                {
                    (companyProfileDocument ?? []).map((values: any, key: number) => {
                        if (values.length !== 0) {
                            return (
                                <Stack key={key} >
                                    <Box sx={{ flexGrow: 1, overflow: 'hidden', px: 3 }} >
                                        <Item sx={{ my: 1, mx: 'auto', p: 2 }} id={values[0] ? values[0].document_type : key} onClick={handleCateClick}>
                                            <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
                                                {
                                                    caret.status !== false && caret.type === values[0].document_type ?
                                                        <CaretDown width={"2%"} type={values[0].document_type} size={12} onClick={handleCaret} /> :
                                                        <CaretUp width={"2%"} type={values[0].document_type} size={12} onClick={handleCaret} />

                                                }
                                                <Folder width={"5%"} size={32} />
                                                <Stack sx={{ display: "flex", textAlign: "left", width: "87%" }}>
                                                    <Typography sx={{ display: "flex", fontWeight: 500 }}>{t(values[0].document_type)}</Typography>
                                                    <Typography>{values.length} {t("items")}</Typography>
                                                </Stack>
                                            </Stack>
                                        </Item>
                                    </Box>
                                    {
                                        (caret.type === values[0].document_type && caret.status === true) &&
                                        values.map((value: any, key: number) => {
                                            return (
                                                <Box key={key} id={value.documentId} sx={{ flexGrow: 3, overflow: 'hidden', px: 3 }}>
                                                    <Item sx={{ width: "95.5%", my: 1, p: 2, float: "right" }} key={key}>
                                                        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
                                                            <Stack sx={{ width: "4%" }}>
                                                                <FileText size={32} />
                                                            </Stack>
                                                            <Stack sx={{ width: "81%", textAlign: "left" }}>
                                                                <Typography noWrap>{value.file_name}</Typography>
                                                                <Typography sx={{ fontSize: "12px" }} noWrap>{value.file_size} {t('kbs')}</Typography>
                                                            </Stack>
                                                            <Stack sx={{ width: "14.5%" }}>
                                                                <Typography noWrap sx={{ fontWeight: 500 }}>{t("created_at")}</Typography>
                                                                <Typography noWrap sx={{ fontSize: "13px" }}>{value.createdAt.slice(0, 10)}</Typography>
                                                            </Stack>
                                                            <Stack sx={{ width: "5.5%" }}>
                                                                <Tooltip title="Document settings">
                                                                    <IconButton
                                                                        onClick={handleClick}
                                                                        aria-controls={open ? 'account-menu' : undefined}
                                                                        aria-haspopup="true"
                                                                        aria-expanded={open ? 'true' : undefined}
                                                                    >
                                                                        <DotsThreeVertical size={32} />
                                                                    </IconButton>
                                                                </Tooltip>
                                                                <Menu
                                                                    anchorEl={anchorEl}
                                                                    id="account-menu"
                                                                    open={open}
                                                                    onClose={handleClose}
                                                                    slotProps={{
                                                                        paper: {
                                                                            elevation: 0,
                                                                            sx: {
                                                                                overflow: 'visible',
                                                                                filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                                                                mt: 1.5,
                                                                                '& .MuiAvatar-root': {
                                                                                    width: 32,
                                                                                    height: 32,
                                                                                    ml: -0.5,
                                                                                    mr: 1,
                                                                                },
                                                                                '&::before': {
                                                                                    content: '""',
                                                                                    display: 'block',
                                                                                    position: 'absolute',
                                                                                    top: 0,
                                                                                    right: 14,
                                                                                    width: 10,
                                                                                    height: 10,
                                                                                    bgcolor: 'background.paper',
                                                                                    transform: 'translateY(-50%) rotate(45deg)',
                                                                                    zIndex: 0,
                                                                                },
                                                                            },
                                                                        },
                                                                    }}
                                                                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                                                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                                                >
                                                                    <Button id="delete-item" onClick={(evt) => { evt.stopPropagation(); handleDelete(value.documentId, value.file_id); }}>
                                                                        {t("delete")}
                                                                    </Button>
                                                                </Menu>
                                                            </Stack>
                                                        </Stack>
                                                    </Item>
                                                </Box>
                                            );
                                        })
                                    }
                                </Stack>
                            )
                        }
                    })
                }
            </Stack>
        </form >
    )
}

export const ProfileDocuments = () => {
    return (
        <FormProvider option={{
            defaultValues,
            resolver: zodResolver(schema)
        }}>
            <ProfileDocumentsForm />
        </FormProvider>
    )
}
import { JSX } from "react";
import { UITypes } from "./ui-types";
import { Control, FieldErrors } from "react-hook-form";
import TabUI from "./ui-components/tabs";
import SelectUI from "./ui-components/select";
import TextAreaUI from "./ui-components/textarea";
import TextField from "./ui-components/textfield";
import MultiSelectBtn from "./ui-components/multi-select-btn";
import OneSelectBtn from "./ui-components/one-select-btn";
import MultiContainedSelectBtn from "./ui-components/multi-contained-select-btn";
import SearchTextField from "./ui-components/search-textfield";
import SearchAutoTextField from "./ui-components/search-auto-textfield";
import AutoTextField from "./ui-components/auto-textfield";
import PageNavigation from "./ui-components/page-navigation";
import FileUpload from "./ui-components/file-upload";
import AVATARUPLoad from "./ui-components/avatar-upload";
import { Box, Stack, useMediaQuery } from "@mui/material";
import ReactSelect from "./ui-components/react-select";

interface UIProps {
    control: Control<any>;
    item: any;
    errors: FieldErrors<any>;
    onAction?: (action: string) => void;
    onSubmit?: any;
}

const UIRender = ({ control, item, errors, onAction, onSubmit }: UIProps): JSX.Element => {
    const isMobile = useMediaQuery((theme: any) => theme.breakpoints.down('sm'));

    switch (item.type) {
        case UITypes.ROW_LAYOUT:
            return (
                <Stack
                    direction={isMobile ? "column" : "row"}
                    spacing={2}
                    alignItems="flex-end"
                    sx={{ width: '100%' }}
                >
                    {item.fields.map((field: any) => (
                        <Box
                            key={field.name}
                            sx={{
                                width: isMobile ? '100%' : field.width,
                                flexGrow: field.width === "80%" ? 1 : 0,
                                flexShrink: 0
                            }}
                        >
                            <UIRender
                                control={control}
                                item={field}
                                errors={errors}
                                onAction={onAction}
                                onSubmit={onSubmit}
                            />
                        </Box>
                    ))}
                </Stack>
            );
        case UITypes.TEXTFIELD:
        case UITypes.TEXTFIELD_BUTTON:
            return (
                <TextField control={control} item={item} errors={errors} onAction={onAction} />
            )
        case UITypes.TEXTAREA:
            return (
                <TextAreaUI control={control} item={item} errors={errors} />
            )
        case UITypes.SELECT:
            return (
                <SelectUI control={control} item={item} errors={errors} />
            )
        case UITypes.TAB:
            return (
                <TabUI control={control} item={item} errors={errors} onSubmit={onSubmit} />
            )
        case UITypes.MULTI_SELECT_BTN:
            return (
                <MultiSelectBtn control={control} item={item} errors={errors} />
            )
        case UITypes.ONE_SELECT_BTN:
            return (
                <OneSelectBtn control={control} item={item} errors={errors} />
            )
        case UITypes.MULTI_CONTAINED_SELEECT_BTN:
            return (
                <MultiContainedSelectBtn control={control} item={item} errors={errors} />
            )
        case UITypes.SEARCH_TEXTFIELD:
            return (
                <SearchTextField control={control} item={item} errors={errors} />
            )
        case UITypes.SEARCH_AUTO_TEXTFIELD:
            return (
                <SearchAutoTextField control={control} item={item} errors={errors} />
            )
        case UITypes.AUTO_TEXTFIELD:
            return (
                <AutoTextField control={control} item={item} errors={errors} />
            )
        case UITypes.PAGE_NAVIGATION:
            return (
                <PageNavigation control={control} item={item} errors={errors} onSubmit={onSubmit} />
            )
        case UITypes.FILEUPLOAD:
            return (
                <FileUpload control={control} item={item} errors={errors} />
            )
        case UITypes.AVATARUPLOAD:
            return (
                <AVATARUPLoad control={control} item={item} errors={errors} />
            )
        case UITypes.REACT_SELECT:
            return (
                <ReactSelect control={control} item={item} errors={errors} />
            )
        default:
            return (<></>)
    }
}

export default UIRender

// const UIRender = ({ control, item, errors }: { control: Control<any>, item: any, errors: FieldErrors<any> }): JSX.Element => {
//     const isMobile = useMediaQuery((theme: any) => theme.breakpoints.down('sm'));

//     // Handle grouped fields
//     if (item.group === "contact-info") {
//         return (
//             <Stack
//                 direction={isMobile ? "column" : "row"}
//                 spacing={2}
//                 sx={{ width: '100%' }}
//                 alignItems="flex-end"
//             >
//                 {item.fields.map((field: any) => (
//                     <Box
//                         key={field.name}
//                         sx={{
//                             width: isMobile ? '100%' : field.width,
//                             flexShrink: 0  // Prevents fields from shrinking
//                         }}
//                     >
//                         {field.type === UITypes.SELECT ? (
//                             <SelectUI
//                                 control={control}
//                                 item={field}
//                                 errors={errors}
//                                 sx={{ width: '100%' }}
//                             />
//                         ) : (
//                             <TextField
//                                 control={control}
//                                 item={field}
//                                 errors={errors}
//                                 sx={{ width: '100%' }}
//                             />
//                         )}
//                     </Box>
//                 ))}
//             </Stack>
//         );
//     }
//     switch (item.type) {
//         case UITypes.TEXTFIELD:
//         case UITypes.TEXTFIELD_BUTTON:
//             return (
//                 <TextField control={control} item={item} errors={errors} onAction={onAction} />
//             )
//         case UITypes.TEXTAREA:
//             return (
//                 <TextAreaUI control={control} item={item} errors={errors} />
//             )
//         case UITypes.SELECT:
//             return (
//                 <SelectUI control={control} item={item} errors={errors} />
//             )
//         case UITypes.TAB:
//             return (
//                 <TabUI control={control} item={item} errors={errors} onSubmit={onsubmit} />
//             )
//         case UITypes.MULTI_SELECT_BTN:
//             return (
//                 <MultiSelectBtn control={control} item={item} errors={errors} />
//             )
//         case UITypes.ONE_SELECT_BTN:
//             return (
//                 <OneSelectBtn control={control} item={item} errors={errors} />
//             )
//         case UITypes.MULTI_CONTAINED_SELEECT_BTN:
//             return (
//                 <MultiContainedSelectBtn control={control} item={item} errors={errors} />
//             )
//         case UITypes.SEARCH_TEXTFIELD:
//             return (
//                 <SearchTextField control={control} item={item} errors={errors} />
//             )
//         case UITypes.SEARCH_AUTO_TEXTFIELD:
//             return (
//                 <SearchAutoTextField control={control} item={item} errors={errors} />
//             )
//         case UITypes.AUTO_TEXTFIELD:
//             return (
//                 <AutoTextField control={control} item={item} errors={errors} />
//             )
//         case UITypes.PAGE_NAVIGATION:
//             return (
//                 <PageNavigation control={control} item={item} errors={errors} onSubmit={onsubmit} />
//             )
//         case UITypes.FILEUPLOAD:
//             return (
//                 <FileUpload control={control} item={item} errors={errors} />
//             )
//         case UITypes.AVATARUPLOAD:
//             return (
//                 <AVATARUPLoad control={control} item={item} errors={errors} />
//             )
//         case UITypes.ROW_LAYOUT:
//             return (
//                 <Stack
//                     direction={isMobile ? "column" : "row"}
//                     spacing={2}
//                     alignItems="flex-end"
//                 >
//                     {item.fields.map((field: any) => (
//                         <Box
//                             key={field.name}
//                             sx={{
//                                 width: isMobile ? '100%' : field.width,
//                                 minWidth: isMobile ? '100%' : field.width
//                             }}
//                         >
//                             <UIRender
//                                 control={control}
//                                 item={field}
//                                 errors={errors}
//                                 onAction={onAction}
//                                 onSubmit={onsubmit}
//                             />
//                         </Box>
//                     ))}
//                 </Stack>
//             );
//         default:
//             return <></>;
//     }
// }

// export default UIRender;
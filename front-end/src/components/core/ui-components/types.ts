import { Control, FieldErrors } from "react-hook-form";

export interface UIProps {
    control: Control<any>,
    item: any,
    errors: FieldErrors<any>
}
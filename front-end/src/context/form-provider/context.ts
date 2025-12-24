import { createContext } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";

export const FormContext = createContext<UseFormReturn<FieldValues, any, FieldValues>
    | undefined>(undefined)
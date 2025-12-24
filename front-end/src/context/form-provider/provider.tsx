import { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { FormContext } from "./context";

const FormProvider = ({ children, option }: { children: ReactNode, option: any }) => {
    const form = useForm(option)
    return (
        <FormContext.Provider value={form}>
            {
                children
            }
        </FormContext.Provider>
    )
}

export { FormProvider };
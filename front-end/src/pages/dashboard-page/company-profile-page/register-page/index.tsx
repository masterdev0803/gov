import { JSX } from "react";
import { Paper } from "@mui/material";
import RegisterForm from "@/components/company-profile/register-form";

export const RegisterPage = (): JSX.Element => {
    return (
        <Paper elevation={3}>
            <RegisterForm />
        </Paper>
    )
}
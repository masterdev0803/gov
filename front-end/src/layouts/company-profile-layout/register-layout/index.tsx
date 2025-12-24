import Logo from "@/components/core/logo";
import { Box, Stack } from "@mui/material";
import { ReactNode, JSX } from "react";

const RegisterLayout = ({ children }: { children: ReactNode }): JSX.Element => {
    return (
        <Box sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            bgcolor: "var(--mui-palette-primary-50)",
        }}>
            <Stack spacing={4}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "center", flex: "1 1 auto" }}>
                    <Logo color="dark" width={70} height={40} />
                </Stack>
                {
                    children
                }
            </Stack>
        </Box>
    )
}

export default RegisterLayout
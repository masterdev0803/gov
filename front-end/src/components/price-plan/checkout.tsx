import { Box } from "@mui/material";
import { JSX } from "react";
import { useSearchParams } from "react-router-dom";

export const Checkout = (): JSX.Element => {
    const [params] = useSearchParams()
    const sessionId = params.get("session_id")

    console.log(sessionId)

    return (
        <Box>

        </Box>
    )
}

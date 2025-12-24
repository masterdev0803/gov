import { Box, Typography } from "@mui/material";
import { JSX } from "react";

const InfoItem = ({ label = "UNDEFINE", icon }: { label?: string | number, icon: JSX.Element }): JSX.Element => {
    return (
        <Box display="flex" alignItems="center" gap={1} padding="8px 0px">
            {icon}
            <Typography variant="body2" fontSize={12}>
                {label}
            </Typography>
        </Box>
    )
}

export default InfoItem
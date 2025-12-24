import { Box, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";

const CustomLegend = ({ payload }: { payload?: any[] }): JSX.Element | undefined => {
    const { t } = useTranslation()
    if (payload) {
        return (
            <Stack direction="row" spacing={2}>
                {
                    payload.map((item) => {
                        return (
                            <Box key={item.value} display="flex" alignItems="center">
                                <Box sx={{ width: 12, height: 12, backgroundColor: item.color, borderRadius: "2px", marginRight: 1 }} />
                                <Typography variant="body2">
                                    {t(item.value)}
                                </Typography>
                            </Box>
                        )
                    })
                }
            </Stack>
        )
    }
    return undefined
}

export default CustomLegend
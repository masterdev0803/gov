import { JSX } from "react";
import { formatBigNumber } from "@/lib/currency";
import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export const CustomTooltip = ({ active, payload }: { active?: boolean, payload?: any[] }): JSX.Element | undefined => {
    const { t } = useTranslation()
    if (active && payload && payload.length) {
        const { agency_name } = payload[0].payload;
        return (
            <Stack style={{ backgroundColor: '#fff', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}>
                <Typography variant="body1" fontWeight="bold">{agency_name}</Typography>
                <Stack>
                    {
                        payload.map((item) => {
                            return (
                                <Typography key={item.name} variant="body2" color={item.fill}>{`${t(item.name)}: ${formatBigNumber(item.value)}`}</Typography>
                            )
                        })
                    }
                </Stack>
            </Stack>
        );
    }
    return undefined;
};
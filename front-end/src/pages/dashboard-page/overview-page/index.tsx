import OverViewHeader from "@/components/overview/header";
import GSAOpportunities from "@/components/search/gsa-opportunities";
import { useGSAFilter } from "@/store/gsa-filter-provider/hooks";
import { Box, Stack } from "@mui/material";
import { useEffect } from "react";

export const OverViewPage = () => {
    const { gsaData, loading, query, loadGSAFilter } = useGSAFilter()
    useEffect(() => {
        if (!gsaData && query && !loading) {
            loadGSAFilter(query)
        }
    })
    return (
        <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <Stack padding={2} spacing={4} width="100%" maxWidth="1272px" >
                <OverViewHeader />
                <GSAOpportunities />
            </Stack>
        </Box>
    )
}
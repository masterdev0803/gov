import SearchForm from "@/components/search";
import GSAOpportunities from "@/components/search/gsa-opportunities";
import { Box, Stack } from "@mui/material";

export const SearchPage = () => {
    return (
        <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <Stack padding={2} spacing={4} width="100%" maxWidth="1272px" >
                <SearchForm />
                <GSAOpportunities />
            </Stack>
        </Box>
    )
}
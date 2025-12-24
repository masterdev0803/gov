import { JSX } from "react";
import { Stack } from "@mui/material";
import OpportunityItem from "./opportunity-item";
import { Opportunity } from "@/lib/gsa/type";

const OpportunityList = ({ opportunities, onItemClick }: { opportunities: Opportunity[], onItemClick: (item: Opportunity) => void }): JSX.Element => {
    return (
        <Stack spacing={4}>
            {
                opportunities.map((item: Opportunity, index) => {
                    return <OpportunityItem key={index} opportunity={item} onItemClick={onItemClick} />
                })
            }
        </Stack>
    )
}

export default OpportunityList
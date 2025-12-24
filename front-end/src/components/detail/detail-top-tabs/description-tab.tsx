import { useDetailDescription } from "@/store/detail-description-provider/hooks";
import { DetailOpportunity } from "@/lib/gsa/type";
import { Box } from "@mui/material";
import { JSX, useEffect } from "react";
import { ScaleLoader } from "react-spinners";

const Description = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    const { description, loading, loadDescription } = useDetailDescription()
    useEffect(() => {
        if (!loading) {
            if (!description) {
                loadDescription(opportunity.description)
            } else if (description.url !== opportunity.description) {
                loadDescription(opportunity.description)
            }
        }
    })
    return (
        <Box sx={{ flexGrow: 1, minHeight: "300px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            {
                loading ? <ScaleLoader color="var(--mui-palette-primary-300)" /> : <div dangerouslySetInnerHTML={{ __html: description?.description ?? "" }} />
            }
        </Box>
    )
}

const DescriptionTab = ({ opportunity }: { opportunity: DetailOpportunity }): JSX.Element => {
    return (
        <Description opportunity={opportunity} />
    )
}

export default DescriptionTab
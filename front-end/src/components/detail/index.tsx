import { useDetail } from "@/store/detail-provider/hooks";
import { Box, Link, Stack } from "@mui/material"
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../core/spinner";
import LeftPanel from "./left-panel";
import RightPanel from "@/components/detail/right-panel";
import { useEffect } from "react";

const Detail = ({ listPage }: { listPage: string }) => {
    const { t } = useTranslation()
    const { opportunity, loading, loadOpportunity } = useDetail()
    const { id } = useParams()
    const navigate = useNavigate()
    const handleListing = () => {
        navigate(`/dashboard/${listPage}`)
    }
    useEffect(() => {
        if (id && !loading) {
            if (!opportunity) {
                loadOpportunity(id)
            } else if (opportunity.noticeId !== id) {
                loadOpportunity(id)
            }
        }
    })
    return (
        <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <Stack padding={2} spacing={4} width="100%" maxWidth="1272px" >
                <Stack direction="row" sx={{ flexGrow: 1 }}>
                    <Box justifyContent="center" alignItems="center" display="flex" width="fit-content">
                        <ArrowLeft color="var(--mui-palette-neutral-500)" />
                        <Link sx={{ cursor: "pointer" }}
                            ml={1}
                            color="var(--mui-palette-neutral-900)"
                            onClick={handleListing}>
                            {t("listings")}
                        </Link>
                    </Box>
                </Stack>
                {
                    opportunity ?
                        <Stack direction="row" justifyContent="center" alignItems="flex-start" sx={{ flexGrow: 1 }} spacing={2}>
                            <LeftPanel opportunity={opportunity} />
                            <RightPanel opportunity={opportunity} />
                        </Stack> :
                        undefined
                }
            </Stack>
            <Spinner loading={loading} />
        </Box>
    )
}

const DetailPage = ({ listPage }: { listPage: string }) => {
    return (
        <Detail listPage={listPage} />
    )
}

export default DetailPage
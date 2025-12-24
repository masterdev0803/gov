import { Button, Card, CardContent, CardHeader, Divider, Stack, Typography } from "@mui/material";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { Star } from "@phosphor-icons/react/dist/ssr/Star";
import { TagSimple } from "@phosphor-icons/react/dist/ssr/TagSimple";
import { Bank } from "@phosphor-icons/react/dist/ssr/Bank";
import { CalendarBlank } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { Calendar } from "@phosphor-icons/react/dist/ssr/Calendar";
import { Barcode } from "@phosphor-icons/react/dist/ssr/Barcode";
import InfoItem from "./info-item";
import { parseDueDate, parseFullParentPathName, parsePostedDate } from "@/lib/gsa/parse";
import { Opportunity } from "@/lib/gsa/type";
import { useSavedOpportunity } from "@/store/saved-opportunity-provider/hook";

const OpportunityItem = ({ opportunity, onItemClick }: { opportunity: Opportunity, onItemClick: (item: Opportunity) => void }): JSX.Element => {
    const { t } = useTranslation()
    const { createOpportunityData } = useSavedOpportunity();
    const fullParentPathName = parseFullParentPathName(opportunity.fullParentPathName)
    const postedDate = parsePostedDate(opportunity.postedDate, t)
    const dueDate = parseDueDate(opportunity.responseDeadLine, t)
    const handleClick = () => {
        onItemClick(opportunity)
    }
    let data = {
        title: opportunity.title,
        due_date: opportunity.responseDeadLine,
        solicitation_number: opportunity.solicitationNumber,
        last_updated: opportunity.updatedDate || opportunity.postedDate
    }
    const handleSaveClick = (evt: any) => {
        evt.stopPropagation();
        createOpportunityData(data);
    }
    return (
        <Card sx={{ flexGrow: 1, cursor: "pointer" }} onClick={handleClick}>
            <CardHeader title={opportunity.title}
                action={
                    <Button onClick={handleSaveClick} startIcon={<Star />}>
                        {t("save")}
                    </Button>
                } />
            <CardContent>
                <Stack divider={<Divider />} spacing={5}>
                    <Typography>
                        {
                            `[${t("ai_summary")}] ${opportunity.summaryText}`
                        }
                    </Typography>
                    <Stack direction="row" spacing={5} justifyContent="space-between">
                        <Stack>
                            <InfoItem label={fullParentPathName.departmentName} icon={<Bank width="22.5px" height="18px" />} />
                            <InfoItem label={opportunity.type} icon={<TagSimple width="22.5px" height="18px" />} />
                            <InfoItem label={opportunity.naicsCode} icon={<Barcode width="22.5px" height="18px" />} />
                        </Stack>
                        <Stack>
                            <InfoItem label={postedDate} icon={<CalendarBlank width="22.5px" height="18px" />} />
                            <InfoItem label={dueDate} icon={<Calendar width="22.5px" height="18px" />} />
                        </Stack>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default OpportunityItem
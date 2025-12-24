import { JSX, useEffect } from "react";
import { Box } from "@mui/material";
import { useGSAFilter } from "@/store/gsa-filter-provider/hooks";
import OpportunityList from "./opportunity-list";
import Spinner from "@/components/core/spinner";
import UIRender from "@/components/core/ui-render";
import { UI } from "./gsa-opportunities-ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";
import { useNavigate } from "react-router-dom";
import { Opportunity } from "@/lib/gsa/type";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";

const defaultValues = {
    page_navigation: {
        value: 1,
        option: 10,
        total: 0,
    }
}

const schema = zod.object({
    page_navigation: zod.object({
        value: zod.number().min(1),
        option: zod.number().min(5).max(10),
        total: zod.number().min(0),
    })
})

const GSAOpportunitiesForm = (): JSX.Element => {
    const navigate = useNavigate()
    const { control, handleSubmit, formState: { errors }, setValue } = useFormContext()
    const { gsaData, query, loading, loadGSAFilter } = useGSAFilter()
    const onSubmit = (values: any) => {
        const { page_navigation } = values
        if (query && !loading) {
            loadGSAFilter({
                ...query,
                offset: (page_navigation.value - 1) * page_navigation.option,
                limit: page_navigation.option
            })
        }
    }
    const onCustomSubmit = () => {
        handleSubmit(onSubmit)()
    }
    const handleOpportunity = (item: Opportunity) => {
        navigate(`${item.noticeId}`)
    }
    useEffect(() => {
        if (gsaData?.totalRecords) {
            setValue("page_navigation.total", gsaData?.totalRecords)
        }
    }, [gsaData?.totalRecords, setValue])
    return (
        <Box sx={{ flexGrow: 1 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <OpportunityList opportunities={gsaData?.opportunitiesData || []} onItemClick={handleOpportunity} />
                <Box mt={10}>
                    {
                        UI.map((item) => {
                            return (<Box key={item.name} sx={{ flexGrow: 1 }}>
                                <UIRender control={control} item={item} errors={errors} onSubmit={onCustomSubmit} />
                            </Box>)
                        })
                    }
                </Box>
            </form>
            <Spinner loading={loading} />
        </Box>
    )
}
const GSAOpportunities = (): JSX.Element => {
    return (
        <FormProvider option={{
            defaultValues,
            resolver: zodResolver(schema)
        }}>
            <GSAOpportunitiesForm />
        </FormProvider>
    )
}
export default GSAOpportunities
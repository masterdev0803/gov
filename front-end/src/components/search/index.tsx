import { Box, Stack } from "@mui/material"
import SearchBox from "@/components/search/search-box-form";
import FilterBox from "@/components/search/filter-box-from";
import { z as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGSAFilter } from "@/store/gsa-filter-provider/hooks";
import { useEffect } from "react";
import { FormProvider } from "@/context/form-provider/provider";
import { useFormContext } from "@/context/form-provider/hooks";

const defaultValues = {
    search: "",
    platform: "federal",
    type: "r",
    due_date: "active_only",
    elevation: 0,
    sort_by: [
        "sort_by_date_posted"
    ],
    posted_date: "past_day",
    contract_type: [],
    set_aside_code: "",
    naics_codes: [],
    department_agency: [],
    offset: 0,
    limit: 10
}

const schema = zod.object({
    search: zod.string(),
    platform: zod.string(),
    type: zod.string(),
    due_date: zod.string(),
    elevation: zod.number(),
    sort_by: zod.array(zod.string()),
    posted_date: zod.string(),
    contract_type: zod.array(zod.string()),
    set_aside_code: zod.string(),
    naics_codes: zod.array(zod.number().gte(10000, "must_match_6_digit_format").lte(99999, "must_match_6_digit_format")),
    department_agency: zod.array(zod.string()),
    offset: zod.number(),
    limit: zod.number().min(1, "must_be_greater_than_or_equal_to").max(10, "must_be_less_than_or_equal_to")
})

const SearchFormComponent = () => {
    const { gsaData, loading, query, loadGSAFilter } = useGSAFilter()
    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useFormContext()

    const onSubmit = (values: any) => {
        if (!loading) {
            loadGSAFilter({
                ...values
            })
        }
    }
    useEffect(() => {
        if (!gsaData && !loading) {
            loadGSAFilter(query || defaultValues)
        }
    })
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ flexGrow: 1 }}>
                <Stack spacing={4}>
                    <SearchBox control={control} errors={errors} isPending={loading} />
                    <FilterBox control={control} errors={errors} />
                </Stack>
            </Box>
        </form>
    )
}

const SearchForm = () => {
    const { query } = useGSAFilter()
    return (
        <FormProvider option={{
            defaultValues: query || defaultValues,
            resolver: zodResolver(schema)
        }}>
            <SearchFormComponent />
        </FormProvider>
    )
}

export default SearchForm
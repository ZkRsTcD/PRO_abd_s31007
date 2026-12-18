import axios from "axios";
import type { StoppageListItem, FilterListsData, FilterParameters, ReasonRaportItem, FilterReportParameters, ReportMode } from "./typesStoppage";
import { z } from "zod";
import { StoppageListItemSchema, FilterListsDataSchema, ReasonRaportItemSchema } from "./typesStoppage";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const stoppageApi = {

    getFilteredStoppage: async (filters: FilterParameters): Promise<StoppageListItem[]> => {
        const { data } = await httpClient.get('/stoppage', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                worksNo: filters.worksNo,
                partNo: filters.partNo,
                machine: filters.machine,
                offset: filters.offset,
                limit: filters.limit
            }
        });
        return z.array(StoppageListItemSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get('/stoppage/filter-data');
        return FilterListsDataSchema.parse(data);
    },

    getReasonsReport: async (filters: FilterReportParameters): Promise<ReasonRaportItem[]> => {
        const { data } = await httpClient.get('/stoppage/report-data', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                worksNo: filters.worksNo,
                partNo: filters.partNo,
                machine: filters.machine,
                mode: filters.mode
            }
        });
        return z.array(ReasonRaportItemSchema).parse(data);
    }

}
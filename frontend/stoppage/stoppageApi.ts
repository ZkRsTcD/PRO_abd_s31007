import axios from "axios";
import type { StoppageListItem, FilterListsData, FilterParameters, ReasonRaportItem, FilterReportParameters } from "./typesStoppage";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const stoppageApi = {

    getFilteredStoppage: async (filters: FilterParameters): Promise<StoppageListItem[]> => {
        const { data } = await httpClient.get<StoppageListItem[]>('/stoppage', {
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
        return data;
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get<FilterListsData>('/stoppage/filter-data');
        return data;
    },

    getReasonsReport: async (filters: FilterReportParameters): Promise<ReasonRaportItem[]> => {
        const { data } = await httpClient.get<ReasonRaportItem[]>('/stoppage/report-data', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                worksNo: filters.worksNo,
                partNo: filters.partNo,
                machine: filters.machine,
            }
        });
        return data;
    }

}
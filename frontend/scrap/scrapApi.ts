import axios from "axios";
import type { ScrapListItem, FilterListsData, FilterParameters, ReasonRaportItem, FilterReportParameters } from "./typesScrap";
import { z } from "zod";
import { ScrapListItemSchema, FilterListsDataSchema, ReasonRaportItemSchema } from "./typesScrap";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const scrapApi = {

    getFilteredScrap: async (filters: FilterParameters): Promise<ScrapListItem[]> => {
        const { data } = await httpClient.get('/scrap', {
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
        return z.array(ScrapListItemSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get('/scrap/filter-data');
        return FilterListsDataSchema.parse(data);
    },

    getReasonsReport: async (filters: FilterReportParameters): Promise<ReasonRaportItem[]> => {
        const { data } = await httpClient.get('/scrap/report-data', {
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
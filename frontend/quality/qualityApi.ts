import axios from "axios";
import { z } from "zod";
import { type QualityListItem, type FilterParameters, type FilterListsData, type QualityDetails, QualityListItemSchema, FilterListsDataSchema } from "./typesQuality";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const qualityApi = {

    getFilteredQuality: async (filters: FilterParameters): Promise<QualityListItem[]> => {
        const { data } = await httpClient.get('/quality', {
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
        return z.array(QualityListItemSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get('/quality/filter-data');
        return FilterListsDataSchema.parse(data);
    },

    getDetails: async (quality_id: number): Promise<QualityDetails> => {
        const { data } = await httpClient.get<QualityDetails>(`/quality/details/${quality_id}`);
        return data;
    }

}
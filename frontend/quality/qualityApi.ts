import axios from "axios";
import type { QualityListItem, FilterParameters, FilterListsData, QualityDetails } from "./typesQuality";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const qualityApi = {

    getFilteredQuality: async (filters: FilterParameters): Promise<QualityListItem[]> => {
        const { data } = await httpClient.get<QualityListItem[]>('/quality', {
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
        //console.log(data);
        return data;
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get<FilterListsData>('/quality/filter-data');
        return data;
    },

    getDetails: async (quality_id: number): Promise<QualityDetails> => {
        const { data } = await httpClient.get<QualityDetails>(`/quality/details/${quality_id}`);
        return data;
    }

    //@router.get("/quality/details/{quality_id}")

}
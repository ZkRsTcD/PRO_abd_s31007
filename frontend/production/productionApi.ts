import axios from "axios";
import { z } from "zod";
import type { ProductionBatch, FilterParameters, FilterListsData } from "./typesProduction"
import { ProductionBatchSchema, FilterListsDataSchema } from "./typesProduction";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const productionApi = {
    
    getFilteredProduction: async (filters: FilterParameters): Promise<ProductionBatch[]> => {
        
        const { data } = await httpClient.get('/production', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                worksNo: filters.worksNo,
                partNo: filters.partNo,
                offset: filters.offset,
                limit: filters.limit
            }});
        return z.array(ProductionBatchSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get('/production/filter-data');
        return FilterListsDataSchema.parse(data);
    }

}

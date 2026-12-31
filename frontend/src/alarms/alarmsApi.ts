import { httpClient } from "../shared/httpClient";
import { z } from "zod";
import type { AlarmRaport, FilterListsData, FilterParameters } from "./typesAlarms";
import { AlarmRaportSchema, FilterListsDataSchema } from "./typesAlarms";

export const alarmsApi = {

    getFilteredAlarms: async (filters: FilterParameters): Promise<AlarmRaport[]> => {
        const { data } = await httpClient.get('/alarms', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                machine: filters.machine,
                operator: filters.operator,
                offset: filters.offset,
                limit: filters.limit
            }
        });
        return z.array(AlarmRaportSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
        const { data } = await httpClient.get('/alarms/filter-data');
        return FilterListsDataSchema.parse(data);
    }

}

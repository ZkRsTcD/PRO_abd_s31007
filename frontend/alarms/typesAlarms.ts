import { z } from "zod";

export const AlarmRaportSchema = z.object({
    id: z.number().int(),
    machine_code: z.string(),
    timestart: z.string(),
    fname: z.string(),
    sname: z.string(),
    reason: z.string(),
})
export type AlarmRaport = z.infer<typeof AlarmRaportSchema>;

export interface FilterParameters {
    fromDate?: string;
    toDate?: string;
    machine?: string;
    operator?: string;
    offset: number;
    limit: number;
}

export const FilterListsDataSchema = z.object({
    machines: z.array(z.string()),
    operators: z.array(z.string())
})
export type FilterListsData = z.infer<typeof FilterListsDataSchema>;

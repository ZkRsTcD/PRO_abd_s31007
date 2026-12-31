import { z } from "zod";

export const QualityListItemSchema = z.object({
    id: z.number().int(),
    MachineWorkCycles_id: z.number(),
    machine_code: z.string(),
    timestart: z.string(),
    worksorder: z.string(),
    partnum: z.string(),
    quantity: z.number(),
    timework: z.number(),
    fname: z.string(),
    sname: z.string(),
    weight: z.number(),
    diameter: z.number(),
    isOk: z.boolean(),
    supervisor_fname: z.string().nullish(),
    supervisor_sname: z.string().nullish()
})
export type QualityListItem = z.infer<typeof QualityListItemSchema>;

export interface FilterParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    worksNo?: string;
    partNo?: string;
    machine?: string;
    offset: number;
    limit: number;
}

export const FilterListsDataSchema = z.object({
    worksNos: z.array(z.string()),
    partNos: z.array(z.string()),
    machines: z.array(z.string())
})
export type FilterListsData = z.infer<typeof FilterListsDataSchema>;

export interface QualityDetails {
    fname: string;
    sname: string;
    c_length: boolean;
    c_diamet: boolean;
    n_brittle: boolean;
    n_fibrous: boolean;
    g_cut: boolean;
}

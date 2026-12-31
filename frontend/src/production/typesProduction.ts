import { z } from "zod";

export const ProductionBatchSchema = z.object({
    id: z.number(),
    machine_code: z.string(),
    timestart: z.string(),
    worksorder: z.string(),
    partnum: z.string(),
    name: z.string(),       //Recipe name
    quantity: z.number(),
    fname: z.string(),     //User fname
    sname: z.string(),     //User sname
    timework: z.number(),
    timewait: z.number(),
    //reason: z.string().nullish()     //Stop reason
})
export type ProductionBatch = z.infer<typeof ProductionBatchSchema>;

export interface FilterParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    worksNo?: string;
    partNo?: string;
    offset: number;
    limit: number;
}

export const FilterListsDataSchema = z.object({
    worksNos: z.array(z.string()),
    partNos: z.array(z.string())
})
export type FilterListsData = z.infer<typeof FilterListsDataSchema>;


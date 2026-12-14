import { z } from "zod";

export const StoppageListItemSchema = z.object({
    id: z.number(),
    machine_code: z.string(),
    timestart: z.string(),
    worksorder: z.string(),
    partnum: z.string(),
    fname: z.string(),
    sname: z.string(),
    timewait: z.number(),
    reason: z.string()
})
export type StoppageListItem = z.infer<typeof StoppageListItemSchema>;

// export interface StoppageListItem {
//     id: number;
//     machine_code: string;
//     timestart: string;
//     worksorder: string;
//     partnum: string;
//     fname: string;
//     sname: string;
//     timewait: number;
//     reason: string;
// }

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

// export interface FilterListsData {
//     worksNos: string[];
//     partNos: string[];
//     machines: string[];
// }

export interface FilterReportParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    worksNo?: string;
    partNo?: string;
    machine?: string;
}

export const ReasonRaportItemSchema = z.object({
    reasonName: z.string(),
    cnt: z.number(),
    totalWait: z.number()
})
export type ReasonRaportItem = z.infer<typeof ReasonRaportItemSchema>

// export interface ReasonRaportItem {
//     reasonName: string;
//     cnt: number;
//     totalWait: number;
// }

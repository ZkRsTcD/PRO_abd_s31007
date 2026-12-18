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

export interface FilterReportParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    worksNo?: string;
    partNo?: string;
    machine?: string;
    mode: ReportMode;
}

export const ReasonRaportItemSchema = z.object({
    groupBy: z.string(),
    cnt: z.number(),
    totalWait: z.number()
})
export type ReasonRaportItem = z.infer<typeof ReasonRaportItemSchema>



export type ReportMode = "Reason" | "Operator" | "Machine"

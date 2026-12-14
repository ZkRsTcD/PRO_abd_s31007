export interface StoppageListItem {
    id: number;
    machine_code: string;
    timestart: string;
    worksorder: string;
    partnum: string;
    fname: string;
    sname: string;
    timewait: number;
    reason: string;
}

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

export interface FilterListsData {
    worksNos: string[];
    partNos: string[];
    machines: string[];
}

export interface FilterReportParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    worksNo?: string;
    partNo?: string;
    machine?: string;
}

export interface ReasonRaportItem {
    reasonName: string;
    cnt: number;
    totalWait: number;
}

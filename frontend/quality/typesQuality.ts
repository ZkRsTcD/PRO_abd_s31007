export interface QualityListItem {
    id: number;
    MachineWorkCycles_id: number;
    machine_code: string;
    timestart: string;
    worksorder: string;
    partnum: string;
    quantity: number;
    timework: number;
    fname: string;
    sname: string;
    weight: number;
    diameter: number;
    isOk: boolean;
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

export interface QualityDetails {
    fname: string;
    sname: string;
    c_length: boolean;
    c_diamet: boolean;
    n_brittle: boolean;
    n_fibrous: boolean;
    g_cut: boolean;
}

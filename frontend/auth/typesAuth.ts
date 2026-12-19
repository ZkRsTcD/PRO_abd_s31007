export interface AuthUser {
    id: number;
    fname: string;
    sname: string;
    login: string;
}

export interface LoginResponse {
    token: string;
    user: AuthUser;
}

export interface MenuResponse {
    id: number;
    title: string;
    page_address: string;
}



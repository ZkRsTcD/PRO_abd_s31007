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



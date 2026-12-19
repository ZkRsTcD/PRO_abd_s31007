import axios from "axios";
import type { AuthUser, LoginResponse, MenuResponse } from "./typesAuth";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const authApi = {

    login: async (login: string, password: string): Promise<LoginResponse> => {
        const { data } = await httpClient.post<LoginResponse>("/auth/login", {
            login, 
            password
        })
        return data;
    },

    getMe: async (token: string): Promise<AuthUser> => {
        const { data } = await httpClient.get<AuthUser>("/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return data;
    },

    getAllowedMenu: async (token: string): Promise<MenuResponse[]> => {
        const { data } = await httpClient.get<MenuResponse[]>("/auth/menu", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return data;
    }

}

import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'auth_jwt_token';
export const API_BASE_URL: string = 'http://localhost:8080';

export const httpClient = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' }
})

httpClient.interceptors.request.use((config) => {
    try {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY);
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch {
        //
    }
    return config;
});
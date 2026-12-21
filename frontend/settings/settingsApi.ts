import axios from "axios";
import type { User, Role, Menu, RoleUsersUpdate, RoleMenuCreate, RoleMenuDelete, CreateUserPayload, ChangePasswordPayload, ChangeSelectedPwdPayload, ChangeSelectedDataPayload, ChangeRoleDscPayload } from "./typesSettings";
import type { AuthUser } from "../auth/typesAuth";
import { z } from "zod"
import { UserSchema, RoleSchema, MenuSchema, UserResponseSchema } from "./typesSettings";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

httpClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_jwt_token');
    if (token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const settingsApi = {
    getUsers: async (): Promise<User[]> => {
        const { data } = await httpClient.get('/settings/users');
        return z.array(UserSchema).parse(data);
    },

    getRoles: async (): Promise<Role[]> => {
        const { data } = await httpClient.get('/settings/roles');
        return z.array(RoleSchema).parse(data);
    },

    getAssignedUsers: async (roleId: number): Promise<User[]> => {
        const { data } = await httpClient.get<User[]>(`/settings/assignedusers/${roleId}`);
        return data;
    },

    getMenu: async (): Promise<Menu[]> => {
        const { data } = await httpClient.get('/settings/menu');
        return z.array(MenuSchema).parse(data);
    },

    getPermittedMenu: async (roleId: number): Promise<Menu[]> => {
        const { data } = await httpClient.get<Menu[]>(`/settings/menu/${roleId}`);
        return data;
    },

    updateRoleUserPermissions: async (data: RoleUsersUpdate): Promise<void> => {
        await httpClient.put(`/settings/role/updateusers`, data);
    },

    createRoleMenuPermissions: async (data: RoleMenuCreate): Promise<void> => {
        await httpClient.post('/settings/role/createmenupermissions', data);
    },

    removeRoleMenuPermissions: async (data: RoleMenuDelete): Promise<void> => {
        await httpClient.delete('/settings/role/deletemenupermissions', {data});
    },

    createUser: async (payload: CreateUserPayload): Promise<AuthUser> => {
        const { data } = await httpClient.post<AuthUser>('/settings/create-new-user', payload);
        console.log(data);
        return data;
    },

    updatePassword: async (payload: ChangePasswordPayload): Promise<void> => {
        await httpClient.put('/auth/change-password', payload);
    },

    updateSelectedUserPassword: async (payload: ChangeSelectedPwdPayload): Promise<void> => {
        await httpClient.put('/auth/change-selected-password', payload);
    },

    updateSelectedUserData: async (payload: ChangeSelectedDataPayload): Promise<void> => {
        await httpClient.put('/settings/change-selected-data', payload);
    },

    updateRoleDescription: async (payload: ChangeRoleDscPayload): Promise<void> => {
        await httpClient.put('/settings/edit-role-dsc', payload);
    },

    createNewRole: async (): Promise<void> => {
        await httpClient.post('/settings/new-role');
    },

    getUsersId: async (): Promise<number> => {
        const { data } = await httpClient.get('/auth/me');
        const parsed = UserResponseSchema.parse(data);
        return parsed.id;
    }
}

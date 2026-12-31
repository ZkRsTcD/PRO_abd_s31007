import { z } from "zod";

export const UserSchema = z.object({
    id: z.number(),
    fname: z.string(),
    sname: z.string(),
    login: z.string().nullish(),
    role_id: z.number(),
    hasSettingsAccess: z.boolean()
})
export type User = z.infer<typeof UserSchema>;

export const RoleSchema = z.object({
    id: z.number(),
    name: z.string(),
    number_of_users: z.number()
})
export type Role = z.infer<typeof RoleSchema>;

export const MenuSchema = z.object({
    id: z.number(),
    title: z.string()
})
export type Menu = z.infer<typeof MenuSchema>;

export interface RoleUsersUpdate {
    roleId: number;
    toAdd: number[];
    toRemove: number[];
}

export interface RoleMenuCreate {
    roleId: number;
    toAdd: number[];
}

export interface RoleMenuDelete {
    roleId: number;
    toRemove: number[];
}

export interface CreateUserPayload {
    fname: string;
    sname: string;
    login: string;
    password: string;
}

export interface ChangePasswordPayload {
    newPassword: string;
    currentPassword: string;
}

export interface ChangeSelectedPwdPayload {
    id: number;
    newPassword: string
}

export interface ChangeSelectedDataPayload {
    id: number;
    newFname: string;
    newSname: string;
    newLogin?: string;
}

export interface ChangeRoleDscPayload {
    id: number;
    newName: string;
}

export const UserResponseSchema = z.object({
    id: z.number(),
    fname: z.string(),
    sname: z.string(),
    login: z.string(),
})
export type UserResponse = z.infer<typeof UserResponseSchema>;

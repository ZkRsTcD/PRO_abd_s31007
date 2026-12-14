export interface User /*Account*/ {
    id: number;
    fname: string;
    sname: string;
    login: string;
    role_id: number;
}

export interface Role {
    id: number;
    name: string;
    number_of_users: number;
}

export interface Menu {
    id: number;
    title: string;
}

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
    newLogin: string;
}

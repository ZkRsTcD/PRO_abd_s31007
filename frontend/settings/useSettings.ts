import { useCallback, useEffect, useState } from "react";
import { settingsApi } from "./settingsApi";
import type { User, Role, Menu, CreateUserPayload, ChangePasswordPayload, ChangeSelectedPwdPayload, ChangeSelectedDataPayload } from './typesSettings'

export function useSettings() {
    const [users, setUsers] = useState<User[]>([]);
    const [loadingUsers, setLoadingUsers] = useState<boolean>(true);
    const [roles, setRoles] = useState<Role[]>([]);
    const [loadingRoles, setLoadingRoles] = useState<boolean>(true);
    const [menu, setMenu] = useState<Menu[]>([]);
    const [loadingMenu, setLoadingMenu] = useState<boolean>(true);

    const [usersError, setUsersError] = useState<string|null>(null);
    const [rolesError, setRolesError] = useState<string|null>(null);
    const [menuError, setMenuError] = useState<string|null>(null);

    const [selectedRoleId, setSelectedRoleId] = useState<number|null>(null);
    const [assignedusersIds, setAssignedUsersIds] = useState<number[]>([]);
    const [permittedMenuIds, setPermittedMenuIds] = useState<number[]>([]);

    const [prevAssignedUsersIds, setPrevAssignedUsersIds] = useState<number[]>([]);
    const [prevPermittedMenuIds, setPrevPermittedMenuIds] = useState<number[]>([]);

    const [anyChangeInPermissions, setAnyChangeInPermissions] = useState<boolean>(false);

    const [fnameNewUser, setFnameNewUser] = useState<string>('');
    const [snameNewUser, setSnameNewUser] = useState<string>('');
    const [loginNewUser, setLoginNewUser] = useState<string>('');
    const [passwordNewUser, setPasswordNewUser] = useState<string>('');

    const [passwordChangeInput, setPasswordChangeInput] = useState<string>('');

    const [passwordChangeUserId, setPasswordChangeUserId] = useState<number|null>(null);
    const [dataChangeUserId, setDataChangeUserId] = useState<number|null>(null);
    const [selectedChangePwdUser, setSelectedChangePwdUser] = useState<User|null>(null);
    const [selectedChangeDataUser, setSelectedChangeDataUser] = useState<User|null>(null);

    const [whoIsLoggedId, setWhoIsLoggedId] = useState<number|null>(null);
    

    const loadUsers = useCallback(async () => {
        try {
            setLoadingUsers(true);
            const data = await settingsApi.getUsers();
            setUsers(data);
            setUsersError(null);
        } catch (err) {
            setUsersError(err instanceof Error ? err.message : 'Błąd pobierania danych');
        } finally {
            setLoadingUsers(false);
        }
    }, []);

    const loadRoles = useCallback(async () => {
        try {
            setLoadingRoles(true);
            const data = await settingsApi.getRoles();
            setRoles(data);
            setRolesError(null);
        } catch (err) {
            setRolesError(err instanceof Error ? err.message : 'Błąd pobierania danych');
        } finally {
            setLoadingRoles(false);
        }
        //console.log(roles);
    }, []);

    const loadMenu = useCallback(async () => {
        try {
            setLoadingMenu(true);
            const data = await settingsApi.getMenu();
            setMenu(data);
            setMenuError(null);
        } catch (err) {
            setMenuError(err instanceof Error ? err.message : 'Błąd pobierania danych')
        } finally {
            setLoadingMenu(false);
        }
    }, []);

    const handleSelectRole = useCallback(async (roleId: number) => {
        setSelectedRoleId(roleId);
        try {
            const assignedUsers = await settingsApi.getAssignedUsers(roleId);
            const permittedMenu = await settingsApi.getPermittedMenu(roleId);
            setAssignedUsersIds(assignedUsers.map((u) => u.id));
            setPermittedMenuIds(permittedMenu.map((m) => m.id));
            setAnyChangeInPermissions(false);
            setPrevAssignedUsersIds(assignedUsers.map((u) => u.id));
            setPrevPermittedMenuIds(permittedMenu.map((m) => m.id));
        } catch (err) {
            console.error("Błąd pobierania przypisanych użytkowników", err)
        }
    }, []);

    const handleToggleUser = useCallback((userId: number) => {
        setAssignedUsersIds((prev) => prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]);
        setAnyChangeInPermissions(true);
    }, [])

    const handleToggleMenu = useCallback((menuId: number) => {
        setPermittedMenuIds((prev) => prev.includes(menuId) ? prev.filter((id) => id !== menuId) : [...prev, menuId]);
        setAnyChangeInPermissions(true)
    }, []);

    const handleSubmitChanges = async() => {
        const addedAssignedUsersIds = assignedusersIds.filter(id => !prevAssignedUsersIds.includes(id));
        const removedAssignedUsersIds = prevAssignedUsersIds.filter(id => !assignedusersIds.includes(id));

        const addedPermittedMenuIds = permittedMenuIds.filter(id => !prevPermittedMenuIds.includes(id));
        const removedPermittedMenuIds = prevPermittedMenuIds.filter(id => !permittedMenuIds.includes(id));

        try{
            if(selectedRoleId){
                if(addedAssignedUsersIds.length !== 0 || removedAssignedUsersIds.length !== 0){
                    await settingsApi.updateRoleUserPermissions({roleId: selectedRoleId, toAdd: addedAssignedUsersIds, toRemove: removedAssignedUsersIds});
                }
                if(addedPermittedMenuIds.length !== 0){
                    await settingsApi.createRoleMenuPermissions({roleId: selectedRoleId, toAdd: addedPermittedMenuIds});
                }
                if(removedPermittedMenuIds.length !== 0){
                    await settingsApi.removeRoleMenuPermissions({roleId: selectedRoleId, toRemove: removedPermittedMenuIds});
                }
            }
            window.alert("Pomyślnie zapisano zmiany");
        } catch (err) {
            console.error("Błąd przy zapisywaniu zmian: ", err);
            window.alert("Nie udało się zapisać zmian");
        }

        loadRoles();
        setAnyChangeInPermissions(false);
    }

    const handleNewUser = useCallback(async(payload: CreateUserPayload) => {
        if(!payload.fname || !payload.sname || !payload.login || !payload.password){
            window.alert('Wypełnij wszystkie pola nowego użytkownika');
            return;
        }
        if(payload.password.length < 6){
            window.alert('Hasło musi być dłuższe');
            return;
        }
        try{
            await settingsApi.createUser(payload);
            window.alert('Nowe konto zostało utworzone');
            setFnameNewUser('');
            setSnameNewUser('');
            setLoginNewUser('');
            setPasswordNewUser('');
            await Promise.all([loadUsers(), loadRoles(), loadMenu()]);
        } catch(err: any) {
            console.error(err.response?.data ?? err)
            window.alert(`Wystąpił błąd przy tworzeniu nowego konta: ${err}`);
        } 
    }, [loadUsers, loadRoles, loadMenu])

    const handlePasswordChange = useCallback(async(payload: ChangePasswordPayload) => {
        if(payload.newPassword.length < 6){
            window.alert("Nowe hasło musi mieć co najmniej 6 znaków");
            return;
        }
        try{
            await settingsApi.updatePassword(payload);
            setPasswordChangeInput("");
            window.alert("Twoje hasło zostało zmienione");
        } catch (err) {
            console.error("Błąd przy zmianie hasła: ", err);
            window.alert("Nie udało się zmienić hasła (wpisz jeszcze raz obecne hasło)");
        }
    }, []);

    const handleSelectedUserPwdChange = useCallback(async(payload: ChangeSelectedPwdPayload) => {
        if(payload.newPassword.length < 6){
            window.alert("Nowe hasło musi mieć co najmniej 6 znaków");
            return;
        }
        try{
            await settingsApi.updateSelectedUserPassword(payload);
            window.alert("Hasło użytkownika zostało zmienione");
            setPasswordChangeUserId(null);
            setDataChangeUserId(null);
        } catch (err) {
            console.error("Błąd przy zmianie hasła: ", err);
            window.alert("Nie udało się zmienić hasła");
        }
    }, []);

    const handleSelectedUserDataChange = useCallback(async(payload: ChangeSelectedDataPayload) => {
        if(payload.newLogin && payload.newLogin.length < 3){
            window.alert("Nowy login musi mieć co najmniej 3 znaków");
            return;
        }
        if(payload.newFname.length < 3){
            window.alert("Nowe imię musi mieć co najmniej 3 znaków");
            return;
        }
        if(payload.newSname.length < 3){
            window.alert("Nowe nazwisko musi mieć co najmniej 3 znaków");
            return;
        }
        try{
            await settingsApi.updateSelectedUserData(payload);
            window.alert("Dane użytkownika zostało zmienione");
            setDataChangeUserId(null);
            setPasswordChangeUserId(null);
            loadUsers();
        } catch (err) {
            console.error("Błąd przy zmianie danych użytkownika: ", err);
            window.alert("Nie udało się zmienić danych użytkownika");
        }
    }, []);

    const handleUpdateRoleDsc = useCallback(async (selectedRoleId: number, newDescription: string) => {
        try{
            await settingsApi.updateRoleDescription({id: selectedRoleId, newName: newDescription});
            loadRoles();
        } catch (err) {
            console.error("Błąd przy zmianie danych roli: ", err);
            window.alert("Nie udało się zmienić danych roli");
        }
    }, [])

    const handleNewRole = useCallback(async () => {
        try {
            await settingsApi.createNewRole();
            loadRoles();
        } catch (err) {
            console.error("Błąd przy tworzeniu nowej roli: ", err);
            window.alert("Nie udało się stworzyć nowej roli");
        }
    }, [])


    useEffect(() => {
        loadUsers();
        loadRoles();
        loadMenu();
    }, [loadUsers, loadRoles, loadMenu]);

    useEffect(() => {
        let active = true;
        settingsApi.getUsersId()
            .then((id) => {
                if (active) {
                    setWhoIsLoggedId(id);
                }
            })
            .catch((err) => {
                console.error("Nie udało się pobrać ID użytkownika:", err);
            });

        return () => {
            active = false;
        };
    }, []);



    return {
        users,
        loadingUsers,
        roles,
        loadingRoles,
        menu,
        loadingMenu,
        usersError,
        rolesError,
        menuError,
        selectedRoleId,
        assignedusersIds,
        permittedMenuIds,
        anyChangeInPermissions,
        passwordChangeInput,
        fnameNewUser,
        snameNewUser,
        loginNewUser,
        passwordNewUser,
        passwordChangeUserId,
        dataChangeUserId,
        selectedChangePwdUser,
        selectedChangeDataUser,
        whoIsLoggedId,
        handleSelectRole,
        handleToggleUser,
        handleToggleMenu,
        handleSubmitChanges,
        setPasswordChangeInput,
        setFnameNewUser,
        setSnameNewUser,
        setLoginNewUser,
        setPasswordNewUser,
        handleNewUser,
        handlePasswordChange,
        setPasswordChangeUserId,
        setDataChangeUserId,
        setSelectedChangePwdUser,
        setSelectedChangeDataUser,
        handleSelectedUserPwdChange,
        handleSelectedUserDataChange,
        handleUpdateRoleDsc,
        handleNewRole
    }
}

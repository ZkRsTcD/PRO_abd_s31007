import React from "react";
import type { User } from '../typesSettings'
import { useLanguage } from "../../i18n/LanguageContext";

interface UsersTableProps {
    users: User[];
    assignedusersIds: number[];
    onSelect: (userId: number) => void;
    selectedRoleId: number | null;
    setPasswordChangeUserId: (newId: number | null) => void;
    setDataChangeUserId: (newId: number | null) => void;
    setSelectedChangePwdUser: (selectedUser: User) => void;
    setSelectedChangeDataUser: (selectedUser: User) => void;
    whoIsLoggedId: number | null;
}

const SettingsUsers: React.FC<UsersTableProps> = ({ users, assignedusersIds, onSelect, selectedRoleId, setPasswordChangeUserId, setDataChangeUserId, setSelectedChangePwdUser, setSelectedChangeDataUser, whoIsLoggedId }) => {

    const { t } = useLanguage();

    return (
        <table>
            <thead>
                <tr>
                    <th></th>
                    <th>ID</th>
                    <th>{t.settings.userTable.name}</th>
                    <th>{t.settings.userTable.password}</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {users.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    users.map(user => (
                        <tr key={user.id}>
                            <td><input 
                            type="checkbox" name="assigned" value={user.id} 
                            checked={assignedusersIds.includes(user.id)} 
                            disabled={selectedRoleId === 1 || selectedRoleId === null} 
                            onChange={() => onSelect(user.id)} 
                            style={{cursor: selectedRoleId === 1 ? 'not-allowed' : 'pointer'}}></input></td>
                            <td>{user.id}</td>
                            <td>{user.fname} {user.sname}</td>
                            <td>
                                {!user.hasSettingsAccess && (
                                    <button onClick={() => {setDataChangeUserId(null); setPasswordChangeUserId(user.id); setSelectedChangePwdUser({id: user.id, fname: user.fname, sname: user.sname, login: user.login, role_id: user.role_id, hasSettingsAccess: false})}}>{t.settings.userTable.changePasswordButton}</button>
                                )}
                            </td>
                            <td>
                                {user.id === whoIsLoggedId && (
                                    <button onClick={() => {setDataChangeUserId(user.id); setPasswordChangeUserId(null); setSelectedChangeDataUser({id: user.id, fname: user.fname, sname: user.sname, login: user.login, role_id: user.role_id, hasSettingsAccess: false})}}>{t.settings.userTable.changeUserDataButton}</button>
                                )}
                                {!user.hasSettingsAccess && (
                                    <button onClick={() => {setDataChangeUserId(user.id); setPasswordChangeUserId(null); setSelectedChangeDataUser({id: user.id, fname: user.fname, sname: user.sname, login: user.login, role_id: user.role_id, hasSettingsAccess: false})}}>{t.settings.userTable.changeUserDataButton}</button>
                                )}
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )

}

export default SettingsUsers;

import React from "react";
import type { User } from '../typesSettings'
import { useLanguage } from "../../i18n/LanguageContext";

interface UsersTableProps {
    users: User[];
    // roleAffiliation: (accountId: number) => void
    // passwordChange: (accountId: number) => void
    // personalDataChange: (accountId: number) => void
    assignedusersIds: number[];
    onSelect: (userId: number) => void;
    selectedRoleId: number | null;
}

const SettingsUsers: React.FC<UsersTableProps> = ({ users, assignedusersIds, onSelect, selectedRoleId}) => {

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
                            <td>TEMPORARY PASSWORD FIELD TEXT</td>
                            <td></td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )

}

export default SettingsUsers;

import React, { useState } from "react";
import type { Role } from '../typesSettings'
import { useLanguage } from "../../i18n/LanguageContext";

interface RolesTableProps {
    roles: Role[];
    selectedRoleId: number | null;
    onSelect: (roleId: number) => void;
    handleUpdateRoleDsc: (selectedRoleId: number, newDsc: string) => void;
    handleNewRole: () => void;
}

const SettingsRoles: React.FC<RolesTableProps> = ({ roles, selectedRoleId, onSelect, handleUpdateRoleDsc, handleNewRole }) => {

    const { t } = useLanguage();

    const [editedId, setEditedId] = useState<number|null>(null);
    const [newRoleDsc, setNewRoleDsc] = useState<string>("");

    const handleNewDsc = (selectedRoleId: number, newDsc: string) => {
        if (editedId === null) {
            window.alert(t.settings.roleTable.changeDscError);
            return;
        }
        const currentRole = roles.find((r) => r.id === editedId)
        if (!currentRole || newDsc === "" || newDsc === currentRole.name) {
            setEditedId(null);
            setNewRoleDsc("");
            return;
        }
        if (newDsc.length < 3) {
            window.alert(t.settings.roleTable.toShort);
            return;
        }
        handleUpdateRoleDsc(selectedRoleId, newDsc);
        setEditedId(null);
        setNewRoleDsc("");
    }

    return (
        <table>
            <thead>
                <tr>
                    <th></th>
                    <th>ID</th>
                    <th>{t.settings.roleTable.description}</th>
                    <th>{t.settings.roleTable.numberOfUsers}</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {roles.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    roles.map(role => (
                        <tr key={role.id}>
                            <td><input type="radio" name="selectedRole" value={role.id} checked={selectedRoleId === role.id} onChange={() => onSelect(role.id)}></input></td>
                            <td>{role.id}</td>
                            {editedId === role.id ? (
                                <div className="RoleChangeDscArea">
                                    <input type="text" placeholder={role.name} onChange={(e) => setNewRoleDsc(e.target.value)}></input>
                                    <button onClick={() => {handleNewDsc(role.id, newRoleDsc)}}>OK</button>
                                </div>
                            ) : (
                                <td>{role.name}</td>
                            )}
                            <td>{role.number_of_users}</td>
                            <td><button onClick={() => setEditedId(role.id)}>{t.settings.roleTable.changeName}</button></td>
                        </tr>
                    ))
                )}
                <tr><td><button onClick={() => {
                    const confirm = window.confirm('Czy na pewno chcesz utworzyć nową rolę?')
                    if (!confirm) return;
                    handleNewRole();
                }}>+</button></td></tr>
            </tbody>
        </table>
    )

}

export default SettingsRoles

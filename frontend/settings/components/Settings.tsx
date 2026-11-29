import React from "react";
import SettingsUsers from "./SettingsUsers";
import { useSettings } from "../useSettings";
import SettingsRoles from "./SettingsRoles";
import SettingsMenu from "./SettingsMenu";
import SettingsNewUser from "./SettingsNewUser"
import PasswordSettings from "./PasswordSettings"
import './Settings.css'
import { useLanguage } from "../../i18n/LanguageContext";


const Settings: React.FC = () => {
    const {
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
        handleSelectRole,
        handleToggleUser,
        handleToggleMenu,
        handleSubmitChanges,
        setFnameNewUser,
        setSnameNewUser,
        setLoginNewUser,
        setPasswordNewUser,
        handleNewUser,
        handlePasswordChange
    } = useSettings();

    const { t } = useLanguage();


    return (
        <div className="Settings">
            <h1>{t.settings.header}</h1>
            <div className="UserSettings">
                <label>{t.settings.userRoleLabel}</label>
                {loadingUsers && <p>{t.settings.loadingUsers}</p>}
                {usersError && <p>{t.common.conError}: {usersError}</p>}
                {!loadingUsers && !usersError && (
                    <SettingsUsers users={users} assignedusersIds={assignedusersIds} onSelect={handleToggleUser} selectedRoleId={selectedRoleId}/>     //Info o błędach i ładowaniu do przeniesienia wewnątrz samej listy
                )}
                {/* <SettingsUsers accounts={users} roleAffiliation={} passwordChange={} personalDataChange={}/> */}
            </div>
            <div className="RoleSettings">
                <label>{t.settings.submitRoleLabel}</label>
                {loadingRoles && <p>{t.settings.loadingRoles}</p>}
                {rolesError && <p>{t.common.conError}: {rolesError}</p>}
                {!loadingRoles && !rolesError && (
                    <SettingsRoles roles={roles} selectedRoleId={selectedRoleId} onSelect={handleSelectRole}/>
                )}
            </div>
            <div className="MenuSettings">
                {loadingMenu && <p>{t.settings.loadingMenu}</p>}
                {menuError && <p>{t.common.conError}: {menuError}</p>}
                {!loadingMenu && !menuError && (
                    <SettingsMenu menu={menu} permittedMenuIds={permittedMenuIds} onSelect={handleToggleMenu} selectedRoleId={selectedRoleId}/>
                )}
            </div>
            <div className="SubmitButton">
                {anyChangeInPermissions && (
                    <button onClick={handleSubmitChanges}>{t.settings.submitButton}</button>
                    
                )}
            </div>
            <div className="CreateNewUserPanel">
                {loadingUsers && <p>{t.settings.loadingUsers}</p>}
                {usersError && <p>{t.common.conError}: {usersError}</p>}
                {!loadingUsers && !usersError && (
                    <SettingsNewUser fnameNewUser={fnameNewUser} snameNewUser={snameNewUser} loginNewUser={loginNewUser} passwordNewUser={passwordNewUser} setFnameNewUser={setFnameNewUser} setSnameNewUser={setSnameNewUser} setLoginNewUser={setLoginNewUser} setPasswordNewUser={setPasswordNewUser} handleNewUser={handleNewUser}/>
                )}
            </div>
            <div className="OwnPasswordChangeArea"> {/*Dodać warunek możliwości zmiany hasła czy wykrywa zalogowanie użytkownika*/}
                <PasswordSettings newPassword={passwordChangeInput} onSubmit={handlePasswordChange}/>
            </div>
        </div>
    )
}

export default Settings;

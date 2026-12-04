import React from "react";
import { useContext } from "react";
import SettingsUsers from "./SettingsUsers";
import { useSettings } from "../useSettings";
import SettingsRoles from "./SettingsRoles";
import SettingsMenu from "./SettingsMenu";
import SettingsNewUser from "./SettingsNewUser"
import PasswordSettings from "./PasswordSettings"
import './Settings.css'
import { useLanguage } from "../../i18n/LanguageContext";
import { AuthContext } from "../../auth/AuthContext";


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
        setPasswordChangeInput,
        setFnameNewUser,
        setSnameNewUser,
        setLoginNewUser,
        setPasswordNewUser,
        handleNewUser,
        handlePasswordChange
    } = useSettings();

    const auth = useContext(AuthContext);
    if (!auth) {
        throw new Error("Błąd auth");
    }

    const { t } = useLanguage();
    const { isAuthenticated } = auth;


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
            <div className="OwnPasswordChangeArea">
                {isAuthenticated && <PasswordSettings passwordChangeInput={passwordChangeInput} setPasswordChangeInput={setPasswordChangeInput} onSubmit={handlePasswordChange}/>}
            </div>
        </div>
    )
}

export default Settings;

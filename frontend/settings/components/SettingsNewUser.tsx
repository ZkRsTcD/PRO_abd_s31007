import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { CreateUserPayload } from "../typesSettings";

interface SettingsNewUserProps {
    fnameNewUser: string;
    snameNewUser: string;
    loginNewUser: string;
    passwordNewUser: string;
    setFnameNewUser: (text: string) => void;
    setSnameNewUser: (text: string) => void;
    setLoginNewUser: (text: string) => void;
    setPasswordNewUser: (text: string) => void;
    handleNewUser: (payload: CreateUserPayload) => void;
}

const SettingsNewUser: React.FC<SettingsNewUserProps> = ({
    fnameNewUser,
    snameNewUser,
    loginNewUser,
    passwordNewUser,
    setFnameNewUser,
    setSnameNewUser,
    setLoginNewUser,
    setPasswordNewUser,
    handleNewUser,
}) => {

    const { t } = useLanguage();

    return (
        <div className="NewUserPanel">
            <input type="text" placeholder={t.settings.newUserPanel.fnamePlaceholder} value={fnameNewUser} onChange={(e) => setFnameNewUser(e.target.value)} />
            <input type="text" placeholder={t.settings.newUserPanel.snamePlaceholder} value={snameNewUser} onChange={(e) => setSnameNewUser(e.target.value)} />
            <input type="text" placeholder="Login" value={loginNewUser} onChange={(e) => setLoginNewUser(e.target.value)} />
            <input type="password" placeholder={t.settings.newUserPanel.passwordPlaceholder} value={passwordNewUser} onChange={(e) => setPasswordNewUser(e.target.value)} />
            <button onClick={() => handleNewUser({fname: fnameNewUser, sname:snameNewUser, login: loginNewUser, password: passwordNewUser})}>{t.settings.newUserPanel.newUserButton}</button>
        </div>
    )
}

export default SettingsNewUser;

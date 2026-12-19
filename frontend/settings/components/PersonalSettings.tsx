import React, { useState, useCallback } from "react";
import { useContext } from "react";
import PasswordSettings from "./PasswordSettings"
import './Settings.css'
import { useLanguage } from "../../i18n/LanguageContext";
import { AuthContext } from "../../auth/AuthContext";
import type { ChangePasswordPayload } from "../typesSettings"
import { settingsApi } from "../settingsApi";

const PersonalSettings: React.FC = () => {
    const auth = useContext(AuthContext);
    if (!auth) {
        throw new Error("Błąd auth");
    }

    const { t } = useLanguage();
    const { isAuthenticated } = auth;

    const [passwordChangeInput, setPasswordChangeInput] = useState<string>('');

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

    return (
        <div className="Settings">
            <h1>{t.settings.header}</h1>
            <div className="OwnPasswordChangeArea">
                {isAuthenticated && 
                <PasswordSettings 
                    passwordChangeInput={passwordChangeInput} 
                    setPasswordChangeInput={setPasswordChangeInput} 
                    onSubmit={handlePasswordChange}/>}
            </div>
        </div>
    );

}

export default PersonalSettings;
import React, { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { ChangePasswordPayload } from "../typesSettings"

interface PasswordSettingsProps {
    passwordChangeInput: string;
    setPasswordChangeInput: (text: string) => void;
    onSubmit: (payload: ChangePasswordPayload) => void;
}

const PasswordSettings: React.FC<PasswordSettingsProps> = ({ passwordChangeInput, setPasswordChangeInput, onSubmit }) => {

    const { t } = useLanguage();

    const [secondPassword, setSecondPassword] = useState<string>("");
    const [currentPasswordInput, setCurrentPasswordInput] = useState<string>("");

    const handleSubmit = async () => {
        onSubmit({newPassword: passwordChangeInput, currentPassword: currentPasswordInput});
        setSecondPassword("");
        setPasswordChangeInput("");
        setCurrentPasswordInput("");
    }

    return (
        <div className="textAndSubmitArea">
            <input type="password" placeholder={t.settings.passwordChange.currentPasswordField} value={currentPasswordInput} onChange={(e) => setCurrentPasswordInput(e.target.value)}></input>
            <input type="password" placeholder={t.settings.passwordChange.newPasswordField} value={passwordChangeInput} onChange={(e) => setPasswordChangeInput(e.target.value)}></input>
            <input type="password" placeholder={t.settings.passwordChange.newPasswordSecondField} value={secondPassword} onChange={(e) => setSecondPassword(e.target.value)}></input>
            <button onClick={() => {passwordChangeInput===secondPassword ? handleSubmit() : window.alert('Hasła nie są takie same')}}>{t.settings.passwordChange.submitPasswordChange}</button>
        </div>
    )

    //Czyszczenie pól

}

export default PasswordSettings

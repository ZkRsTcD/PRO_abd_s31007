import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";

interface PasswordSettingsProps {
    newPassword: string;
    onSubmit: (roleId: number) => void;
}

const PasswordSettings: React.FC<PasswordSettingsProps> = ({ newPassword, onSubmit }) => {

    const { t } = useLanguage();

    return (
        <div className="textAndSubmitArea">
            <input type="text" placeholder={t.settings.passwordChange.newPasswordField}></input>
            <input type="text" placeholder={t.settings.passwordChange.newPasswordSecondField}></input>
            <button onClick={() => onSubmit(4)}>{t.settings.passwordChange.submitPasswordChange}</button>
        </div>
    )

}

export default PasswordSettings

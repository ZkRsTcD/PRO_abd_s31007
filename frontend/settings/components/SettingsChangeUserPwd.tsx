import React, { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { User } from "../typesSettings";
import type { ChangeSelectedPwdPayload } from "../typesSettings"

interface SettingsChangeUserPwdProps {
    setPasswordChangeUserId: (newId: number | null) => void;
    selectedChangePwdUser: User | null;
    setSelectedChangePwdUser: (selectedUser: User | null) => void;
    handleSelectedUserPwdChange: (payload: ChangeSelectedPwdPayload) => void;
}

const SettingsChangeUserPwd: React.FC<SettingsChangeUserPwdProps> = ({
    setPasswordChangeUserId,
    selectedChangePwdUser,
    setSelectedChangePwdUser,
    handleSelectedUserPwdChange
}) => {

    const { t } = useLanguage();

    if (!selectedChangePwdUser){
        return (
            <div className="ErrorUserChangeContainer">
                <button className="xButton" onClick={() => {setPasswordChangeUserId(null); setSelectedChangePwdUser(null)}}>X</button>
                <label style={{color: 'red'}}>{t.common.commonError}</label>
            </div>
        )
    }

    const [firstPassword, setFirstPassword] = useState<string>("");
    const [secondPassword, setSecondPassword] = useState<string>("");


    return (
        <div className="ChangeUserPwdPanel">
            <button className="xButton" onClick={() => {setPasswordChangeUserId(null); setSelectedChangePwdUser(null)}}>X</button>
            <h1>{t.settings.userTable.changeUserPwdLabel}: {selectedChangePwdUser.fname} {selectedChangePwdUser.sname}</h1>
            <input type="password" placeholder={t.settings.passwordChange.newPasswordField} value={firstPassword} onChange={(e) => setFirstPassword(e.target.value)}/>
            <input type="password" placeholder={t.settings.passwordChange.newPasswordSecondField} value={secondPassword} onChange={(e) => setSecondPassword(e.target.value)}/>
            <button 
                onClick={() => {
                    if(firstPassword !== secondPassword) {
                        window.alert("Hasła nie są takie same");
                        return;
                    }
                    if(!selectedChangePwdUser){
                        window.alert("Wystąpił błąd podczas wybierania użytkownika do zmiany hasła");
                        return;
                    }
                    handleSelectedUserPwdChange({id: selectedChangePwdUser.id, newPassword: firstPassword});
                }}
            >{t.settings.userTable.changePasswordButton}</button>
        </div>
    )

}

export default SettingsChangeUserPwd;
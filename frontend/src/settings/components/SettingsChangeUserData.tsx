import React, { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { User } from "../typesSettings";
import type { ChangeSelectedDataPayload } from "../typesSettings"

interface SettingsChangeUserDataProps {
    setDataChangeUserId: (newId: number | null) => void;
    selectedChangeDataUser: User | null;
    setSelectedChangeDataUser: (selectedUser: User | null) => void;
    handleSelectedUserDataChange: (payload: ChangeSelectedDataPayload) => void;
}

const SettingsChangeUserData: React.FC<SettingsChangeUserDataProps> = ({
    setDataChangeUserId,
    selectedChangeDataUser,
    setSelectedChangeDataUser,
    handleSelectedUserDataChange
}) => {

    const { t } = useLanguage();

    if(selectedChangeDataUser){
        const [login, setLogin] = useState<string>(selectedChangeDataUser?.login ?? '');
        const [fname, setFname] = useState<string>(selectedChangeDataUser?.fname);
        const [sname, setSname] = useState<string>(selectedChangeDataUser?.sname);

        return (
            <div className="ChangeUserDataPanel">
                <button className="xButton" onClick={() => {setDataChangeUserId(null); setSelectedChangeDataUser(null)}}>X</button>
                <h1>{t.settings.userTable.changeUserDataLabel}: {selectedChangeDataUser.fname} {selectedChangeDataUser.sname}</h1>
                <input type="text" placeholder="Login" value={login} onChange={(e) => setLogin(e.target.value)}/>
                <input type="text" placeholder={t.settings.newUserPanel.fnamePlaceholder} value={fname} onChange={(e) => setFname(e.target.value)}/>
                <input type="text" placeholder={t.settings.newUserPanel.snamePlaceholder} value={sname} onChange={(e) => setSname(e.target.value)}/>
                <button
                    onClick={() => {
                        if(!selectedChangeDataUser){
                            window.alert("Wystąpił błąd podczas wybierania użytkownika do zmiany danych");
                            return;
                        }
                        handleSelectedUserDataChange({id: selectedChangeDataUser.id, newLogin: login, newFname: fname, newSname: sname})
                    }}
                >{t.settings.userTable.changeUserDataButton}</button>
            </div>
        )

    }else{
        return (
            <div className="ErrorUserChangeContainer">
                <button className="xButton" onClick={() => {setDataChangeUserId(null); setSelectedChangeDataUser(null)}}>X</button>
                <label style={{color: 'red'}}>{t.common.commonError}</label>
            </div>
        )
    }

}

export default SettingsChangeUserData;
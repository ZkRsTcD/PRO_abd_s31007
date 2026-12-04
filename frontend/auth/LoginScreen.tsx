import React, { useContext, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { AuthContext } from "./AuthContext";

const LoginScreen: React.FC = () => {
    const auth = useContext(AuthContext);
    if (!auth) {
        throw new Error("Błąd auth");
    }

    const { t } = useLanguage();
    const { login } = auth;

    const [loginInput, setLoginInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage(null);
        if(!loginInput || !passwordInput) {
            setErrorMessage("Podaj login i hasło")
            return;
        }
        setIsSubmitting(true);
        try{
            await login(loginInput, passwordInput);
        } catch {
            setErrorMessage("Nieprawidłowy login lub hasło");
        } finally {
            setIsSubmitting(false);

        }
    };

    return (
        <div className="LoginScreen">
            <form className="LoginPanel" onSubmit={handleSubmit}>
                <h1>{t.loginScreen.header}</h1>
                <input type="text" placeholder={t.loginScreen.login} value={loginInput} onChange={(e) => setLoginInput(e.target.value)} disabled={isSubmitting} required/>
                <input type="password" placeholder={t.loginScreen.password} value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} disabled={isSubmitting} required/>
                <button type="submit" disabled={isSubmitting}>{t.loginScreen.button}</button>
                {errorMessage && <p className="LoginError">{errorMessage}</p>}
            </form>
        </div>
    )

}

export default LoginScreen;

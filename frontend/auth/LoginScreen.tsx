import React from "react";

interface LoginScreenProps {
    login: string;
    password: string;
    
}

const LoginScreen: React.FC<LoginScreenProps> = ({
    login, password
}) => {

    return (
        <div className="LoginScreen">
            <h1>Logowanie</h1>
            <form className="LoginPanel" onSubmit={}>
                <input type="text" placeholder="Wpisz login" value={login} onChange={}/>
                <input type="password" placeholder="Wpisz hasło" value={password}/>
                <button>Zaloguj</button>
            </form>
        </div>
    )

}

export default LoginScreen;
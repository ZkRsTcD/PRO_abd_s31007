import React from "react";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { AuthUser } from './typesAuth'
import { authApi } from "./authApi";

interface AuthContextProps {
    token: string | null;
    user: AuthUser | null;
    isAuthenticated: boolean;
    isInitializing: boolean;
    login: (login: string, password: string) => Promise<void>;
    logout: () => void;
}

interface AuthProviderProps {
    children: React.ReactNode;
}

const TOKEN_STORAGE_KEY = 'auth_jwt_token';

export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [token, setToken] = useState<string | null>(() => {
        try{
            return localStorage.getItem(TOKEN_STORAGE_KEY);
        } catch {
            return null;
        }
    });
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isInitializing, setIsInitializing] = useState<boolean>(true);

    const login = useCallback(async (userLogin: string, password: string) => {
        try {
            const data = await authApi.login(userLogin, password);
            try{
                localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
            } catch (error){
                console.warn("Błąd przy dodawaniu tokena do localStorage", error);
            }
            setToken(data.token);
            setUser(data.user);
        } catch {
            throw new Error("INVALID_CREDENTIALS");
        }
    }, [])

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
        try {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
        } catch (error) {
            console.warn('Błąd przy czyszczeniu tokena z localStorage', error)
        }
    }, []);


    useEffect(() => {
        let active = true;
        async function verifySession() {
            if (!token) {
                if (active) {
                    setUser(null);
                    setIsInitializing(false);
                }
                return;
            }
            setIsInitializing(true);
            try{
                const profile: AuthUser = await authApi.getMe(token);
                if(active){
                    setUser(profile);
                }
            } catch {
                if(active){
                    logout();
                }
            } finally {
                if (active) {
                    setIsInitializing(false);
                }
            }
        }

        verifySession();

        return () => {
            active = false;
        }

    }, [token, logout])


    const value: AuthContextProps = {
        token,
        user,
        isAuthenticated: Boolean(token && user),
        isInitializing,
        login,
        logout
    }

    
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
    
}

export function useAuth(): AuthContextProps {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("Błąd auth");
    }
    return context;
}


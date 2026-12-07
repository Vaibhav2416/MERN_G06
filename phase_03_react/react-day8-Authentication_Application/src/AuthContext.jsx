
import { createContext, useState } from "react";

// STEP 1: Create Context
export const AuthContext = createContext(null);

// STEP 2: Create Provider
export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [registeredUser, setRegisteredUser] = useState(null);

    // Register new user
    const register = (name, email, password) => {
        setRegisteredUser({
            name,
            email,
            password
        });
        return true;
    };

    // Login existing user
    const login = (email, password) => {

        if (
            registeredUser &&
            registeredUser.email === email &&
            registeredUser.password === password
        ) {
            setUser(registeredUser);
            return true;
        }

        return false;
    };

    // Logout user
    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, register, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const login = (username, password) => {
        let loggedUser;

        if (username === "admin" && password === "1234") {
            loggedUser = { username, role: "admin" };
        } else {
            loggedUser = { username, role: "user" };
        }

        setUser(loggedUser);
        setIsLoggedIn(true);

        localStorage.setItem("user", JSON.stringify(loggedUser));
    };

    const logout = () => {
        setUser(null);
        setIsLoggedIn(false);
        localStorage.removeItem('user');
    }

    useState(() => {
        const storedUser = localStorage.getItem('user');
        if(storedUser) {
            setUser(JSON.parse(storedUser));
            setIsLoggedIn(true);
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);
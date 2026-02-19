import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('netflix_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Simulate login
        const storedUsers = JSON.parse(localStorage.getItem('netflix_users') || '[]');
        const existingUser = storedUsers.find(u => u.email === email && u.password === password);

        if (existingUser) {
            const userSession = { email: existingUser.email, name: existingUser.name };
            localStorage.setItem('netflix_user', JSON.stringify(userSession));
            setUser(userSession);
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const signup = (email, password, name) => {
        // Simulate signup
        const storedUsers = JSON.parse(localStorage.getItem('netflix_users') || '[]');
        if (storedUsers.find(u => u.email === email)) {
            return { success: false, error: 'User already exists' };
        }

        const newUser = { email, password, name };
        storedUsers.push(newUser);
        localStorage.setItem('netflix_users', JSON.stringify(storedUsers));

        // Auto login after signup
        const userSession = { email, name };
        localStorage.setItem('netflix_user', JSON.stringify(userSession));
        setUser(userSession);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('netflix_user');
        setUser(null);
    };

    const value = {
        user,
        login,
        signup,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

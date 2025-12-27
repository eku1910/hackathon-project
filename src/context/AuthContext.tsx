import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
    id: string;
    username: string;
    name: string;
    phoneNumber?: string;
    avatar: string;
    role: 'Admin' | 'Technician' | 'Viewer';
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (username: string) => Promise<void>;
    logout: () => void;
    updateProfile: (updates: Partial<User>, newPassword?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('gg_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (username: string) => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockUser: User = {
            id: 'u-admin',
            username,
            name: username === 'admin' ? 'John Doe' : 'Jane Smith',
            phoneNumber: '123-456-7890',
            avatar: `https://ui-avatars.com/api/?name=${username}&background=0D8ABC&color=fff`,
            role: 'Admin'
        };

        setUser(mockUser);
        localStorage.setItem('gg_session', JSON.stringify(mockUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('gg_session');
    };

    const updateProfile = async (updates: Partial<User>, newPassword?: string) => {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay

        if (!user) return;

        const updatedUser = { ...user, ...updates };

        // In a real app, we'd send newPassword to the server here
        if (newPassword) {
            console.log('Password updated to:', newPassword);
        }

        setUser(updatedUser);
        localStorage.setItem('gg_session', JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

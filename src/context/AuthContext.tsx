'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types';

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        // specific logic to persist login across refreshes could go here (e.g. localStorage)
        const storedUser = localStorage.getItem('qa_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (username: string, password: string): boolean => {
        if (username === 'admin' && password === 'admin123') {
            const adminUser: User = { username: 'admin', role: 'admin' };
            setUser(adminUser);
            localStorage.setItem('qa_user', JSON.stringify(adminUser));
            router.push('/admin');
            return true;
        } else if (username === 'user' && password === 'user123') {
            const normalUser: User = { username: 'user', role: 'user' };
            setUser(normalUser);
            localStorage.setItem('qa_user', JSON.stringify(normalUser));
            router.push('/');
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('qa_user');
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

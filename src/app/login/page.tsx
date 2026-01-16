'use client';
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login(username, password);
        if (!success) {
            setError('Invalid credentials');
        }
    };

    return (
        <section className="view-section active">
            <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
                <div className="member-card" style={{ width: '100%', maxWidth: '400px' }}>
                    <div className="card-header">
                        <h2>Login</h2>
                    </div>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    borderRadius: 'var(--radius-sm)',
                                    background: 'rgba(0,0,0,0.2)',
                                    border: '1px solid var(--card-border)',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    borderRadius: 'var(--radius-sm)',
                                    background: 'rgba(0,0,0,0.2)',
                                    border: '1px solid var(--card-border)',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        {error && <p style={{ color: 'var(--accent-secondary)' }}>{error}</p>}
                        <button
                            type="submit"
                            className="nav-btn active"
                            style={{ justifyContent: 'center', marginTop: '1rem' }}
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

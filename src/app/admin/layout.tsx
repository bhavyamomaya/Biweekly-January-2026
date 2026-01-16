'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Simple client-side protection
        if (!user || user.role !== 'admin') {
            router.push('/login');
        }
    }, [user, router]);

    if (!user || user.role !== 'admin') return null;

    return (
        <section>
            <div className="view-section active">
                <div className="dashboard-container">
                    <h2 style={{ marginBottom: '1rem', color: 'var(--accent-warning)' }}>Admin Dashboard</h2>

                    <div className="admin-nav" style={{
                        display: 'flex',
                        gap: '1rem',
                        marginBottom: '2rem',
                        borderBottom: '1px solid var(--card-border)',
                        paddingBottom: '1rem'
                    }}>
                        <Link
                            href="/admin/members"
                            className={`nav-btn ${pathname.includes('/members') ? 'active' : ''}`}
                        >
                            Manage Members
                        </Link>
                        <Link
                            href="/admin/projects"
                            className={`nav-btn ${pathname.includes('/projects') ? 'active' : ''}`}
                        >
                            Manage Projects
                        </Link>
                    </div>

                    {children}
                </div>
            </div>
        </section>
    );
}

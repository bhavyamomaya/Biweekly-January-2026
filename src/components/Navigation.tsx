'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Navigation() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <nav className="main-nav">
            <Link href="/" className={`nav-btn ${pathname === '/' ? 'active' : ''}`}>
                Leaderboard
            </Link>
            <Link href="/projects" className={`nav-btn ${pathname === '/projects' ? 'active' : ''}`}>
                Projects
            </Link>
            <Link href="/performance" className={`nav-btn ${pathname === '/performance' ? 'active' : ''}`}>
                Performance
            </Link>

            {user?.role === 'admin' && (
                <Link href="/admin" className={`nav-btn ${pathname.startsWith('/admin') ? 'active' : ''}`} style={{ borderColor: 'var(--accent-warning)', color: 'var(--accent-warning)' }}>
                    Admin
                </Link>
            )}

            {user ? (
                <button onClick={logout} className="nav-btn" style={{ marginLeft: 'auto' }}>
                    Logout <span style={{ fontSize: '0.8em', opacity: 0.7 }}>({user.username})</span>
                </button>
            ) : (
                <Link href="/login" className={`nav-btn ${pathname === '/login' ? 'active' : ''}`} style={{ marginLeft: 'auto' }}>
                    Login
                </Link>
            )}
        </nav>
    );
}

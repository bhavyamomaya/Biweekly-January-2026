import React from 'react';
import './globals.css';
import Navigation from '@/components/Navigation';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
    title: "MP's Corner Performance",
    description: 'Team performance metrics and leaderboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const dateString = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700&display=swap" rel="stylesheet" />
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
            </head>
            <body>
                <AuthProvider>
                    <div className="background-globes">
                        <div className="globe globe-1"></div>
                        <div className="globe globe-2"></div>
                        <div className="globe globe-3"></div>
                    </div>

                    <header className="main-header">
                        <div className="logo-container">
                            <i className="fa-solid fa-bug-slash logo-icon"></i>
                            <h1>MP's Corner <span className="highlight">Performance</span></h1>
                        </div>

                        <Navigation />

                        <div className="date-display" id="currentDate">{dateString}</div>
                    </header>

                    <main id="app-content">
                        {children}
                    </main>
                </AuthProvider>
            </body>
        </html>
    );
}

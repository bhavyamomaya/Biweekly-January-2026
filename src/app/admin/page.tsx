import React from 'react';

export default function AdminPage() {
    return (
        <div className="member-card">
            <h3>Welcome, Admin</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                Select a category above to start managing the data.
            </p>
            <ul style={{ marginTop: '1rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                <li><strong>Manage Members:</strong> Edit stats, KPIs, and profile info.</li>
                <li><strong>Manage Projects:</strong> Update status, description, and team assignments.</li>
            </ul>
        </div>
    );
}

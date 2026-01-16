'use client';
import React, { useMemo, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Member, Activity } from '@/types';

const Leaderboard = () => {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeModal, setActiveModal] = useState<{ type: 'courses' | 'activities', member: Member } | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const fetchMembers = async () => {
            try {
                const res = await fetch('/api/members');
                const data = await res.json();
                setMembers(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to load leaderboard', error);
                setLoading(false);
            }
        };
        fetchMembers();
    }, []);

    // Sort by Bug Score (Desc), then Bug Count (Desc)
    const sortedMembers = useMemo(() => {
        return [...members].sort((a, b) => {
            if (b.kpis.bugScore !== a.kpis.bugScore) {
                return b.kpis.bugScore - a.kpis.bugScore;
            }
            return b.kpis.bugCount - a.kpis.bugCount;
        });
    }, [members]);

    const getRankClass = (rank: number) => {
        if (rank === 1) return 'rank-1';
        if (rank === 2) return 'rank-2';
        if (rank === 3) return 'rank-3';
        return '';
    };

    const handleKoshClick = (member: Member, type: 'courses' | 'activities') => {
        setActiveModal({ type, member });
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Leaderboard...</div>;

    const modalContent = activeModal && (
        <>
            <div className="modal-overlay" onClick={closeModal} style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9999,
                animation: 'fadeIn 0.2s ease-out'
            }}></div>
            
            <div className="modal-content" style={{
                position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                background: '#1a1b26', padding: '2rem', borderRadius: '12px',
                border: '1px solid var(--card-border)', zIndex: 10000, width: '90%', maxWidth: '500px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                animation: 'scaleIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                maxHeight: '80vh', display: 'flex', flexDirection: 'column'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={activeModal.member.avatar} alt="Avatar" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{activeModal.member.name}</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {activeModal.type === 'courses' ? 'Course Details' : 'Extra Activities'}
                            </p>
                        </div>
                    </div>
                    <button onClick={closeModal} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                </div>

                <div style={{ overflowY: 'auto', flexGrow: 1 }}>
                    {activeModal.type === 'courses' ? (
                        <div>
                            <div style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Total Courses</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{activeModal.member.kpis.courses}</div>
                            </div>
                            {activeModal.member.kpis.courseDetails ? (
                                <div style={{ whiteSpace: 'pre-line', lineHeight: '1.6', color: 'var(--text-primary)' }}>
                                    {activeModal.member.kpis.courseDetails}
                                </div>
                            ) : (
                                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No detailed course information available.</p>
                            )}
                        </div>
                    ) : (
                        <div>
                                {(!activeModal.member.kpis.activities || activeModal.member.kpis.activities.length === 0) ? (
                                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', textAlign: 'center', padding: '1rem' }}>No extra activities recorded.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                        {activeModal.member.kpis.activities.map((act, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid var(--accent-secondary)' }}>
                                                <div style={{ background: 'rgba(255,255,255,0.1)', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <i className="fa-solid fa-star" style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)' }}></i>
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: '600' }}>{act.title}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{act.type}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                        </div>
                    )}
                </div>
            </div>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { opacity: 0; transform: translate(-50%, -50%) scale(0.95); } to { opacity: 1; transform: translate(-50%, -50%) scale(1); } }
                .kpi-item.clickable:hover {
                    background: rgba(255,255,255,0.08); 
                    transform: translateY(-2px);
                    transition: all 0.2s ease;
                }
            `}</style>
        </>
    );

    return (
        <section className="view-section active">
            <div className="dashboard-container">
                {sortedMembers.map((member, index) => {
                    const rank = index + 1;
                    const rankClass = getRankClass(rank);
                    const animationDelay = `${index * 0.1}s`;

                    return (
                        <article
                            key={member.id}
                            className={`member-card ${rankClass}`}
                            style={{
                                animation: 'fadeInUp 0.6s ease-out forwards',
                                animationDelay: animationDelay,
                                opacity: 0,
                                transform: 'translateY(20px)'
                            }}
                        >
                            <div className="rank-badge">#{rank}</div>

                            <div className="card-header">
                                <div className="avatar-container">
                                    <img src={member.avatar} alt={member.name} className="avatar" />
                                    <div className="status-indicator"></div>
                                </div>
                                <div className="member-info">
                                    <h2 className="member-name">{member.name}</h2>
                                    <p className="member-role">{member.role}</p>
                                </div>
                            </div>

                            <div className="kpi-grid">
                                <div className="kpi-item score-kpi">
                                    <div className="kpi-label">Bug Score</div>
                                    <div className="kpi-value-container">
                                        <div className="kpi-value">{member.kpis.bugScore}</div>
                                    </div>
                                </div>

                                <div className="kpi-item count-kpi">
                                    <div className="kpi-label">Bug Count</div>
                                    <div className="kpi-value">{member.kpis.bugCount}</div>
                                    <div className="kpi-trend">
                                        <i className="fa-solid fa-arrow-trend-up"></i>
                                        <span>All time</span>
                                    </div>
                                </div>

                                <div 
                                    className="kpi-item courses-kpi clickable" 
                                    onClick={() => handleKoshClick(member, 'courses')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="kpi-label">Courses <i className="fa-solid fa-circle-info" style={{ marginLeft: '4px', fontSize: '0.8em', opacity: 0.7 }}></i></div>
                                    <div className="kpi-value">{member.kpis.courses}</div>
                                    <div className="courses-list-preview">
                                        {[...Array(Math.min(member.kpis.courses || 0, 3))].map((_, i) => (
                                            <i key={i} className="fa-solid fa-graduation-cap course-icon"></i>
                                        ))}
                                        {(member.kpis.courses || 0) > 3 && (
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', alignSelf: 'center' }}>+</span>
                                        )}
                                    </div>
                                </div>

                                <div 
                                    className="kpi-item activities-kpi clickable"
                                    onClick={() => handleKoshClick(member, 'activities')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="kpi-label">Extra Activities <i className="fa-solid fa-circle-info" style={{ marginLeft: '4px', fontSize: '0.8em', opacity: 0.7 }}></i></div>
                                    <div className="kpi-value">{member.kpis.activities?.length || 0}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                        Click to view details
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {mounted ? createPortal(modalContent, document.body) : null}
        </section>
    );
};

export default Leaderboard;

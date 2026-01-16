'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Member, Activity } from '@/types';

export default function MemberManagement() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState<Member | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const res = await fetch('/api/members');
            const data = await res.json();
            setMembers(data);
        } catch (error) {
            console.error('Failed to fetch members', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (member: Member) => {
        setEditingId(member.id);
        setFormData({ ...member });
        setIsCreating(false);
        setIsPanelOpen(true);
    };

    const handleCreate = () => {
        const newMember: Member = {
            id: 0,
            name: '',
            role: 'QA Engineer',
            avatar: '/avatars/default.png',
            kpis: {
                bugScore: 0,
                bugCount: 0,
                courses: 0,
                courseDetails: '',
                activities: [],
                history: [0, 0, 0, 0, 0, 0]
            }
        };
        setFormData(newMember);
        setIsCreating(true);
        setEditingId(0);
        setIsPanelOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this member?')) return;

        try {
            const res = await fetch(`/api/members/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchMembers();
            } else {
                alert('Failed to delete member');
            }
        } catch (error) {
            console.error('Delete error', error);
        }
    };

    const handleClosePanel = () => {
        setIsPanelOpen(false);
        setTimeout(() => {
            setEditingId(null);
            setFormData(null);
            setIsCreating(false);
        }, 300); // Wait for animation
    };

    const handleSave = async () => {
        if (!formData) return;

        try {
            const method = isCreating ? 'POST' : 'PUT';
            const url = '/api/members';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(isCreating ? formData : [formData])
            });

            if (res.ok) {
                handleClosePanel();
                fetchMembers();
            } else {
                alert('Failed to save');
            }
        } catch (error) {
            console.error('Save error', error);
        }
    };

    // ... Form Handlers ...
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: string, nested?: string) => {
        if (!formData) return;

        if (nested) {
            setFormData({
                ...formData,
                kpis: {
                    ...formData.kpis,
                    [field]: ['bugScore', 'bugCount', 'courses'].includes(field) ? Number(e.target.value) : e.target.value
                }
            });
        } else {
            setFormData({ ...formData, [field]: e.target.value });
        }
    };

    const handleAddActivity = () => {
        if (!formData) return;
        const newActivity: Activity = { type: 'Workshop', title: '' };
        setFormData({
            ...formData,
            kpis: {
                ...formData.kpis,
                activities: [...(formData.kpis.activities || []), newActivity]
            }
        });
    };

    const handleRemoveActivity = (index: number) => {
        if (!formData) return;
        const newActivities = [...formData.kpis.activities];
        newActivities.splice(index, 1);
        setFormData({
            ...formData,
            kpis: {
                ...formData.kpis,
                activities: newActivities
            }
        });
    };

    const handleActivityChange = (index: number, field: keyof Activity, value: string) => {
        if (!formData) return;
        const newActivities = [...formData.kpis.activities];
        newActivities[index] = { ...newActivities[index], [field]: value };
        setFormData({
            ...formData,
            kpis: {
                ...formData.kpis,
                activities: newActivities
            }
        });
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !formData) return;

        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
            const data = await res.json();
            if (data.success) {
                setFormData({ ...formData, avatar: data.url });
            } else {
                alert('Upload failed: ' + data.message);
            }
        } catch (error) {
            console.error('Upload error', error);
            alert('Upload failed');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Team Members</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your QA team profiles and performance metrics.</p>
                </div>
                <button onClick={handleCreate} className="nav-btn active" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <i className="fa-solid fa-plus"></i> Add Member
                </button>
            </div>

            <div className="members-grid">
                {members.map(member => (
                    <div key={member.id} className="member-card">
                        <div className="card-header">
                            <img src={member.avatar} alt={member.name} className="avatar" />
                            <div>
                                <h4>{member.name}</h4>
                                <p style={{ color: 'var(--text-secondary)' }}>{member.role}</p>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                            <div className="stat-box">
                                <span className="label">Score</span>
                                <span className="value">{member.kpis.bugScore}</span>
                            </div>
                            <div className="stat-box">
                                <span className="label">Bugs</span>
                                <span className="value">{member.kpis.bugCount}</span>
                            </div>
                            <div className="stat-box">
                                <span className="label">Courses</span>
                                <span className="value">{member.kpis.courses}</span>
                            </div>
                            <div className="stat-box">
                                <span className="label">Activities</span>
                                <span className="value">{member.kpis.activities?.length || 0}</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                            <button onClick={() => handleEdit(member)} className="nav-btn" style={{ flex: 1 }}>Edit</button>
                            <button onClick={() => handleDelete(member.id)} className="nav-btn delete-btn">
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Slide-over Panel Overlay */}
            <div className={`panel-overlay ${isPanelOpen ? 'open' : ''}`} onClick={handleClosePanel}></div>

            {/* Slide-over Panel */}
            <div className={`slide-panel ${isPanelOpen ? 'open' : ''}`}>
                {formData && (
                    <div className="panel-content">
                        <div className="panel-header">
                            <h3>{isCreating ? 'Add New Member' : 'Edit Member'}</h3>
                            <button onClick={handleClosePanel} className="close-btn"><i className="fa-solid fa-xmark"></i></button>
                        </div>

                        <div className="panel-body">
                            {/* Avatar Section */}
                            <div className="form-section center-text">
                                <div className="avatar-preview-container">
                                    <img src={formData.avatar} alt="Preview" className="avatar-preview" />
                                    <button onClick={() => fileInputRef.current?.click()} className="upload-btn">
                                        <i className="fa-solid fa-camera"></i>
                                    </button>
                                    <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} accept="image/*" />
                                </div>
                            </div>

                            {/* Basic Info */}
                            <div className="form-section">
                                <h4>Basic Info</h4>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input className="input-field" value={formData.name} onChange={(e) => handleChange(e, 'name')} placeholder="e.g. John Doe" />
                                </div>
                                <div className="form-group">
                                    <label>Role</label>
                                    <input className="input-field" value={formData.role} onChange={(e) => handleChange(e, 'role')} placeholder="e.g. Senior QA" />
                                </div>
                            </div>

                            {/* Performance KPIs */}
                            <div className="form-section">
                                <h4>Performance Metrics</h4>
                                <div className="grid-2">
                                    <div className="form-group">
                                        <label>Bug Score</label>
                                        <input type="number" className="input-field" value={formData.kpis.bugScore} onChange={(e) => handleChange(e, 'bugScore', 'kpis')} />
                                    </div>
                                    <div className="form-group">
                                        <label>Bug Count</label>
                                        <input type="number" className="input-field" value={formData.kpis.bugCount} onChange={(e) => handleChange(e, 'bugCount', 'kpis')} />
                                    </div>
                                </div>
                            </div>

                            {/* Learning & Courses */}
                            <div className="form-section">
                                <h4>Learning & Development</h4>
                                <div className="form-group">
                                    <label>Courses Completed</label>
                                    <input type="number" className="input-field" value={formData.kpis.courses} onChange={(e) => handleChange(e, 'courses', 'kpis')} />
                                </div>
                                <div className="form-group">
                                    <label>Course Details</label>
                                    <textarea className="input-field" rows={3} value={formData.kpis.courseDetails || ''} onChange={(e) => handleChange(e, 'courseDetails', 'kpis')} placeholder="List completed courses..." />
                                </div>
                            </div>

                            {/* Extra Activities */}
                            <div className="form-section">
                                <div className="section-header">
                                    <h4>Extra Activities</h4>
                                    <button onClick={handleAddActivity} className="text-btn">+ Add</button>
                                </div>
                                <div className="activities-list">
                                    {formData.kpis.activities?.map((activity, index) => (
                                        <div key={index} className="activity-row">
                                            <input className="input-field" placeholder="Title" value={activity.title} onChange={(e) => handleActivityChange(index, 'title', e.target.value)} />
                                            <input className="input-field short" placeholder="Type" value={activity.type} onChange={(e) => handleActivityChange(index, 'type', e.target.value)} />
                                            <button onClick={() => handleRemoveActivity(index)} className="remove-btn"><i className="fa-solid fa-trash"></i></button>
                                        </div>
                                    ))}
                                    {(!formData.kpis.activities || formData.kpis.activities.length === 0) && (
                                        <p className="empty-text">No extra activities added.</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="panel-footer">
                            <button onClick={handleClosePanel} className="nav-btn">Cancel</button>
                            <button onClick={handleSave} className="nav-btn active">Save Changes</button>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                /* Layout */
                .members-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 1.5rem;
                }
                
                /* Member Card */
                .stat-box {
                    background: rgba(255,255,255,0.05);
                    padding: 8px;
                    border-radius: 8px;
                    text-align: center;
                }
                .stat-box .label {
                    display: block;
                    font-size: 0.7rem;
                    color: var(--text-secondary);
                    text-transform: uppercase;
                }
                .stat-box .value {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: var(--text-primary);
                }
                .delete-btn {
                    color: var(--accent-secondary); 
                    width: 40px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                }
                .delete-btn:hover {
                    background: rgba(236, 72, 153, 0.1);
                }

                /* Slide Panel */
                .panel-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.5);
                    backdrop-filter: blur(4px);
                    z-index: 90;
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.3s ease;
                }
                .panel-overlay.open {
                    opacity: 1;
                    pointer-events: auto;
                }

                .slide-panel {
                    position: fixed;
                    top: 0;
                    right: -100%;
                    width: 450px;
                    max-width: 90vw;
                    height: 100vh;
                    background: #13141f;
                    border-left: 1px solid var(--card-border);
                    z-index: 100;
                    transition: right 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
                    box-shadow: -10px 0 30px rgba(0,0,0,0.5);
                    display: flex;
                    flex-direction: column;
                }
                .slide-panel.open {
                    right: 0;
                }

                .panel-content {
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }

                .panel-header {
                    padding: 1.5rem;
                    border-bottom: 1px solid var(--card-border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: rgba(255,255,255,0.02);
                }
                .panel-header h3 { font-size: 1.25rem; font-weight: 600; }
                .close-btn { background: none; border: none; color: var(--text-secondary); font-size: 1.2rem; cursor: pointer; }
                .close-btn:hover { color: var(--text-primary); }

                .panel-body {
                    flex: 1;
                    overflow-y: auto;
                    padding: 1.5rem;
                }

                .panel-footer {
                    padding: 1.5rem;
                    border-top: 1px solid var(--card-border);
                    display: flex;
                    justify-content: flex-end;
                    gap: 1rem;
                    background: rgba(255,255,255,0.02);
                }

                /* Forms */
                .form-section { margin-bottom: 2rem; }
                .form-section h4 { 
                    font-size: 0.9rem; 
                    text-transform: uppercase; 
                    letter-spacing: 0.05em; 
                    color: var(--accent-primary); 
                    margin-bottom: 1rem; 
                    opacity: 0.9;
                }
                .form-group { margin-bottom: 1rem; }
                .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
                
                .avatar-preview-container {
                    width: 100px;
                    height: 100px;
                    margin: 0 auto;
                    position: relative;
                }
                .avatar-preview {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    object-fit: cover;
                    border: 3px solid var(--card-border);
                }
                .upload-btn {
                    position: absolute;
                    bottom: 0;
                    right: 0;
                    background: var(--accent-primary);
                    color: white;
                    border: none;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                }

                .input-field {
                    width: 100%;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid var(--card-border);
                    padding: 10px 12px;
                    border-radius: 8px;
                    color: white;
                    font-size: 0.95rem;
                    transition: border-color 0.2s;
                }
                .input-field:focus {
                    border-color: var(--accent-primary);
                    outline: none;
                    background: rgba(255,255,255,0.08);
                }
                
                .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
                .text-btn { background: none; border: none; color: var(--accent-success); font-size: 0.85rem; cursor: pointer; font-weight: 500; }
                
                .activity-row { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
                .input-field.short { width: 100px; }
                .remove-btn { background: rgba(255,0,0,0.1); color: var(--accent-secondary); border: none; border-radius: 4px; padding: 0 10px; cursor: pointer; }
                .remove-btn:hover { background: rgba(255,0,0,0.2); }
                .empty-text { color: var(--text-secondary); font-style: italic; font-size: 0.9rem; text-align: center; margin-top: 1rem; }
            `}</style>
        </div>
    );
}

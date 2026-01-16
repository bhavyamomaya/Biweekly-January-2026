'use client';
import React, { useState, useEffect } from 'react';
import { Project } from '@/types';

export default function ManageProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState<Project | null>(null);

    // Fetch initial data
    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/projects');
            if (!res.ok) throw new Error('Failed to fetch');

            const data = await res.json();
            if (Array.isArray(data)) {
                setProjects(data);
            } else {
                console.error('API returned non-array data:', data);
                setProjects([]);
            }
        } catch (error) {
            console.error('Failed to fetch projects', error);
            setProjects([]); // Fallback to empty array
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (project: Project) => {
        setEditingId(project.id);
        setFormData({ ...project });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData(null);
    };

    const handleSave = async () => {
        if (!formData) return;

        try {
            const updatedProjects = projects.map(p => p.id === editingId ? formData : p);

            const res = await fetch('/api/projects', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProjects)
            });

            if (res.ok) {
                setProjects(updatedProjects);
                setEditingId(null);
                setFormData(null);
            } else {
                alert('Failed to save changes');
            }
        } catch (error) {
            console.error('Error saving:', error);
            alert('Error saving changes');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>, field: keyof Project) => {
        if (!formData) return;
        setFormData({ ...formData, [field]: e.target.value });
    };

    if (loading) return <div>Loading projects...</div>;

    return (
        <div>
            <h3>Manage Projects</h3>
            <div className="projects-grid" style={{ marginTop: '1rem' }}>
                {projects.map(project => (
                    <article key={project.id} className={`project-card status-${project.status.toLowerCase()}`}>
                        {editingId === project.id && formData ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label>Name</label>
                                <input className="edit-input" value={formData.name} onChange={(e) => handleChange(e, 'name')} />

                                <label>Status</label>
                                <select className="edit-input" value={formData.status} onChange={(e) => handleChange(e, 'status')}>
                                    <option value="Active">Active</option>
                                    <option value="Testing">Testing</option>
                                    <option value="Done">Done</option>
                                </select>

                                <label>Description</label>
                                <textarea className="edit-input" value={formData.description} onChange={(e) => handleChange(e, 'description')} rows={3} />

                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                    <button onClick={handleSave} className="nav-btn active">Save</button>
                                    <button onClick={handleCancel} className="nav-btn">Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="project-header">
                                    <h3 className="project-title">{project.name}</h3>
                                    <span className="project-status">{project.status}</span>
                                </div>
                                <p className="project-desc">{project.description}</p>
                                <button onClick={() => handleEdit(project)} className="nav-btn" style={{ width: '100%' }}>Edit</button>
                            </>
                        )}
                    </article>
                ))}
            </div>

            <style jsx>{`
                .edit-input {
                    background: rgba(0,0,0,0.2);
                    border: 1px solid var(--card-border);
                    color: white;
                    padding: 4px 8px;
                    border-radius: 4px;
                    width: 100%;
                }
                label {
                    font-size: 0.8rem;
                    color: var(--text-secondary);
                }
            `}</style>
        </div>
    );
}

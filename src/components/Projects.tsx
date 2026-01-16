'use client';
import React, { useState, useEffect } from 'react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [projRes, memRes] = await Promise.all([
                    fetch('/api/projects'),
                    fetch('/api/members')
                ]);
                const projData = await projRes.json();
                const memData = await memRes.json();
                setProjects(projData);
                setMembers(memData);
                setLoading(false);
            } catch (error) {
                console.error('Failed to load project data', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Projects...</div>;

    return (
        <section className="view-section active">
            <div className="projects-grid">
                {projects.map((project) => (
                    <article key={project.id} className={`project-card status-${project.status.toLowerCase()}`}>
                        <div className="project-header">
                            <h3 className="project-title">{project.name}</h3>
                            <span className="project-status">{project.status}</span>
                        </div>
                        <p className="project-desc">{project.description}</p>
                        <div className="project-members">
                            {project.members.map((memberId) => {
                                const member = members.find(m => m.id === memberId);
                                if (!member) return null;
                                return (
                                    <img
                                        key={member.id}
                                        src={member.avatar}
                                        alt={member.name}
                                        className="project-member-avatar"
                                        title={member.name}
                                    />
                                );
                            })}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;

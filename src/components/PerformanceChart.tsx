'use client';
import React, { useState, useEffect } from 'react';

const PerformanceChart = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredMember, setHoveredMember] = useState(null);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const res = await fetch('/api/members');
                const data = await res.json();
                setMembers(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to load performance data', error);
                setLoading(false);
            }
        };
        fetchMembers();
    }, []);

    // SVG Dimensions
    const width = 800;
    const height = 400;
    const padding = 40;

    // Y Axis (60 to 100)
    const yMin = 60;
    const yMax = 100;

    // Colors
    const colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];

    // Generate Grid Lines
    const gridLines = [];
    for (let i = 0; i <= 4; i++) {
        const yVal = yMin + (i * 10);
        const yPos = height - padding - ((yVal - yMin) / (yMax - yMin)) * (height - 2 * padding);
        gridLines.push({ yVal, yPos });
    }

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Performance Chart...</div>;

    return (
        <section className="view-section active">
            <div className="chart-container">
                <h2>Performance Trends (6 Months)</h2>

                <div className="chart-area">
                    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%' }}>
                        {/* Grid Lines */}
                        {gridLines.map((line, i) => (
                            <React.Fragment key={i}>
                                <line
                                    x1={padding} y1={line.yPos}
                                    x2={width - padding} y2={line.yPos}
                                    className="chart-grid-line"
                                />
                                <text
                                    x={padding - 10} y={line.yPos + 4}
                                    textAnchor="end" className="chart-text"
                                >
                                    {line.yVal}%
                                </text>
                            </React.Fragment>
                        ))}

                        {/* Member Lines */}
                        {members.map((member, idx) => {
                            const color = colors[idx % colors.length];
                            const history = member.kpis.history;
                            const isDimmed = hoveredMember && hoveredMember !== member.id;

                            // Create Path Data
                            let pathD = "";
                            const points = history.map((score, hIdx) => {
                                const x = padding + (hIdx / (history.length - 1)) * (width - 2 * padding);
                                const y = height - padding - ((score - yMin) / (yMax - yMin)) * (height - 2 * padding);
                                if (hIdx === 0) pathD += `M ${x} ${y}`;
                                else pathD += ` L ${x} ${y}`;
                                return { x, y };
                            });

                            return (
                                <g key={member.id} className={isDimmed ? 'chart-line dimmed' : 'chart-line'}>
                                    <path
                                        d={pathD}
                                        stroke={color}
                                        fill="none"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        style={{ transition: 'stroke-opacity 0.3s' }}
                                    />
                                    {points.map((pt, pIdx) => (
                                        <circle
                                            key={pIdx}
                                            cx={pt.x} cy={pt.y} r="4"
                                            fill={color}
                                        />
                                    ))}
                                </g>
                            );
                        })}
                    </svg>
                </div>

                <div className="chart-legend">
                    {members.map((member, idx) => (
                        <div
                            key={member.id}
                            className="legend-item"
                            onMouseEnter={() => setHoveredMember(member.id)}
                            onMouseLeave={() => setHoveredMember(null)}
                        >
                            <div
                                className="legend-color"
                                style={{ background: colors[idx % colors.length] }}
                            ></div>
                            {member.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PerformanceChart;

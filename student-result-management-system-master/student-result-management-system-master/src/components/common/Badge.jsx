import React from 'react';
import './Badge.css';

const Badge = ({ color, children }) => {
    // Map grade colors or use direct color
    const getColorVar = (c) => {
        const map = {
            'A+': 'var(--grade-ap)',
            'A': 'var(--grade-a)',
            'B': 'var(--grade-b)',
            'C': 'var(--grade-c)',
            'D': 'var(--grade-d)',
            'F': 'var(--grade-f)',
        };
        return map[c] || c || 'var(--color-secondary)';
    };

    return (
        <span
            className="badge"
            style={{ backgroundColor: getColorVar(color || children) }}
        >
            {children}
        </span>
    );
};

export default Badge;

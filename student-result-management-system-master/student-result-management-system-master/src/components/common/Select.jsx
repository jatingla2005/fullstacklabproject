import React from 'react';
import './Select.css';

const Select = ({ label, options, error, className = '', ...props }) => {
    return (
        <div className={`select-wrapper ${className}`}>
            {label && <label className="select-label">{label}</label>}
            <select
                className={`select-field ${error ? 'select-error' : ''}`}
                {...props}
            >
                <option value="">Select...</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <span className="select-error-text">{error}</span>}
        </div>
    );
};

export default Select;

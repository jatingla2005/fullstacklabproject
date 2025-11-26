import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import Table from '../common/Table';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';
import './Features.css';

const SectionsTab = ({ sections, setSections, students }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentSection, setCurrentSection] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });
    const [errors, setErrors] = useState({});

    const handleOpenModal = (section = null) => {
        if (section) {
            setCurrentSection(section);
            setFormData({
                name: section.name,
                description: section.description
            });
        } else {
            setCurrentSection(null);
            setFormData({
                name: '',
                description: ''
            });
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this section?')) {
            setSections(sections.filter(s => s.id !== id));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validateForm()) return;

        if (currentSection) {
            setSections(sections.map(s =>
                s.id === currentSection.id ? { ...s, ...formData } : s
            ));
        } else {
            setSections([...sections, { id: uuidv4(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Description', accessor: 'description' },
        {
            header: 'Total Students',
            accessor: 'totalStudents',
            render: (row) => students.filter(s => s.section === row.name).length
        },
    ];

    const renderActions = (row) => (
        <>
            <Button
                variant="secondary"
                size="sm"
                onClick={() => handleOpenModal(row)}
                icon={Edit2}
            >
                Edit
            </Button>
            <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(row.id)}
                icon={Trash2}
            >
                Delete
            </Button>
        </>
    );

    return (
        <div className="tab-pane">
            <div className="section-header">
                <h2>Section Management</h2>
                <Button onClick={() => handleOpenModal()} icon={Plus}>
                    Add New Section
                </Button>
            </div>

            <Table
                columns={columns}
                data={sections}
                actions={renderActions}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentSection ? 'Edit Section' : 'Add New Section'}
            >
                <div className="form-layout">
                    <Input
                        label="Name *"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        error={errors.name}
                        placeholder="e.g. Section A"
                    />
                    <div className="input-wrapper">
                        <label className="input-label">Description</label>
                        <textarea
                            className="input-field"
                            rows="3"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Enter section description"
                        />
                    </div>

                    <div className="form-actions">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit}>
                            {currentSection ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default SectionsTab;

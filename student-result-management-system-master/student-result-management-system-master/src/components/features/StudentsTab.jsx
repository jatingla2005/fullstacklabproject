import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import Table from '../common/Table';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import './Features.css';

const StudentsTab = ({ students, setStudents, sections }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        section: '',
        enrollmentDate: ''
    });
    const [errors, setErrors] = useState({});

    const sectionOptions = sections.map(s => ({ label: s.name, value: s.name }));

    const handleOpenModal = (student = null) => {
        if (student) {
            setCurrentStudent(student);
            setFormData({
                name: student.name,
                email: student.email,
                section: student.section,
                enrollmentDate: student.enrollmentDate
            });
        } else {
            setCurrentStudent(null);
            setFormData({
                name: '',
                email: '',
                section: '',
                enrollmentDate: new Date().toISOString().split('T')[0]
            });
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validateForm()) return;

        if (currentStudent) {
            // Update
            setStudents(students.map(s =>
                s.id === currentStudent.id ? { ...s, ...formData } : s
            ));
        } else {
            // Create
            setStudents([...students, { id: uuidv4(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Email', accessor: 'email' },
        { header: 'Section', accessor: 'section' },
        { header: 'Enrollment Date', accessor: 'enrollmentDate' },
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
                <h2>Student Management</h2>
                <Button onClick={() => handleOpenModal()} icon={Plus}>
                    Add New Student
                </Button>
            </div>

            <Table
                columns={columns}
                data={students}
                actions={renderActions}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentStudent ? 'Edit Student' : 'Add New Student'}
            >
                <div className="form-layout">
                    <Input
                        label="Name *"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        error={errors.name}
                        placeholder="Enter student name"
                    />
                    <Input
                        label="Email *"
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        error={errors.email}
                        placeholder="Enter email address"
                    />
                    <Select
                        label="Section"
                        options={sectionOptions}
                        value={formData.section}
                        onChange={e => setFormData({ ...formData, section: e.target.value })}
                    />
                    <Input
                        label="Enrollment Date"
                        type="date"
                        value={formData.enrollmentDate}
                        onChange={e => setFormData({ ...formData, enrollmentDate: e.target.value })}
                    />

                    <div className="form-actions">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit}>
                            {currentStudent ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default StudentsTab;

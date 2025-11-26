import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import Table from '../common/Table';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Badge from '../common/Badge';
import './Features.css';

const ResultsTab = ({ results, setResults, students }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentResult, setCurrentResult] = useState(null);
    const [formData, setFormData] = useState({
        studentId: '',
        subject: '',
        marks: '',
        examDate: ''
    });
    const [errors, setErrors] = useState({});

    // Filters
    const [studentFilter, setStudentFilter] = useState('');
    const [subjectFilter, setSubjectFilter] = useState('');

    const studentOptions = students.map(s => ({ label: s.name, value: s.id }));

    // Get unique subjects for filter
    const subjectOptions = useMemo(() => {
        const subjects = [...new Set(results.map(r => r.subject))];
        return subjects.map(s => ({ label: s, value: s }));
    }, [results]);

    const calculateGrade = (marks) => {
        const m = parseInt(marks);
        if (m >= 90) return 'A+';
        if (m >= 80) return 'A';
        if (m >= 70) return 'B';
        if (m >= 60) return 'C';
        if (m >= 50) return 'D';
        return 'F';
    };

    const handleOpenModal = (result = null) => {
        if (result) {
            setCurrentResult(result);
            setFormData({
                studentId: result.studentId,
                subject: result.subject,
                marks: result.marks,
                examDate: result.examDate
            });
        } else {
            setCurrentResult(null);
            setFormData({
                studentId: '',
                subject: '',
                marks: '',
                examDate: new Date().toISOString().split('T')[0]
            });
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this result?')) {
            setResults(results.filter(r => r.id !== id));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.studentId) newErrors.studentId = 'Student is required';
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
        if (formData.marks === '' || isNaN(formData.marks)) newErrors.marks = 'Marks are required';
        else if (formData.marks < 0 || formData.marks > 100) newErrors.marks = 'Marks must be 0-100';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validateForm()) return;

        const selectedStudent = students.find(s => s.id === formData.studentId);
        const studentName = selectedStudent ? selectedStudent.name : 'Unknown';
        const grade = calculateGrade(formData.marks);

        const resultData = {
            ...formData,
            studentName,
            grade,
            marks: parseInt(formData.marks)
        };

        if (currentResult) {
            setResults(results.map(r =>
                r.id === currentResult.id ? { ...r, ...resultData } : r
            ));
        } else {
            setResults([...results, { id: uuidv4(), ...resultData }]);
        }
        setIsModalOpen(false);
    };

    const filteredResults = results.filter(r => {
        const matchStudent = studentFilter ? r.studentId === studentFilter : true;
        const matchSubject = subjectFilter ? r.subject === subjectFilter : true;
        return matchStudent && matchSubject;
    });

    const columns = [
        { header: 'Student Name', accessor: 'studentName' },
        { header: 'Subject', accessor: 'subject' },
        { header: 'Marks', accessor: 'marks' },
        {
            header: 'Grade',
            accessor: 'grade',
            render: (row) => <Badge color={row.grade}>{row.grade}</Badge>
        },
        { header: 'Exam Date', accessor: 'examDate' },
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
                <h2>Result Management</h2>
                <Button onClick={() => handleOpenModal()} icon={Plus}>
                    Add New Result
                </Button>
            </div>

            <div className="filter-section">
                <div className="filter-item">
                    <Select
                        options={studentOptions}
                        value={studentFilter}
                        onChange={e => setStudentFilter(e.target.value)}
                        className="mb-0"
                        placeholder="All Students"
                    />
                </div>
                <div className="filter-item">
                    <Select
                        options={subjectOptions}
                        value={subjectFilter}
                        onChange={e => setSubjectFilter(e.target.value)}
                        className="mb-0"
                        placeholder="All Subjects"
                    />
                </div>
            </div>

            <Table
                columns={columns}
                data={filteredResults}
                actions={renderActions}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentResult ? 'Edit Result' : 'Add New Result'}
            >
                <div className="form-layout">
                    <Select
                        label="Student *"
                        options={studentOptions}
                        value={formData.studentId}
                        onChange={e => setFormData({ ...formData, studentId: e.target.value })}
                        error={errors.studentId}
                    />
                    <Input
                        label="Subject *"
                        value={formData.subject}
                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        error={errors.subject}
                        placeholder="e.g. Mathematics"
                    />
                    <Input
                        label="Marks (0-100) *"
                        type="number"
                        min="0"
                        max="100"
                        value={formData.marks}
                        onChange={e => setFormData({ ...formData, marks: e.target.value })}
                        error={errors.marks}
                    />
                    <Input
                        label="Exam Date"
                        type="date"
                        value={formData.examDate}
                        onChange={e => setFormData({ ...formData, examDate: e.target.value })}
                    />

                    <div className="form-actions">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit}>
                            {currentResult ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ResultsTab;

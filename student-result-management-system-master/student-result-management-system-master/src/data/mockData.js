export const initialStudents = [
    { id: '1', name: 'John Doe', email: 'john@example.com', section: 'Section A', enrollmentDate: '2023-01-15' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', section: 'Section B', enrollmentDate: '2023-02-20' },
    { id: '3', name: 'Alice Johnson', email: 'alice@example.com', section: 'Section A', enrollmentDate: '2023-03-10' },
];

export const initialSections = [
    { id: '1', name: 'Section A', description: 'Morning Batch', totalStudents: 2 },
    { id: '2', name: 'Section B', description: 'Afternoon Batch', totalStudents: 1 },
    { id: '3', name: 'Section C', description: 'Evening Batch', totalStudents: 0 },
];

export const initialResults = [
    { id: '1', studentId: '1', studentName: 'John Doe', subject: 'Mathematics', marks: 85, grade: 'A', examDate: '2023-10-15' },
    { id: '2', studentId: '1', studentName: 'John Doe', subject: 'Science', marks: 92, grade: 'A+', examDate: '2023-10-18' },
    { id: '3', studentId: '2', studentName: 'Jane Smith', subject: 'Mathematics', marks: 78, grade: 'B', examDate: '2023-10-15' },
];

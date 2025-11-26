import React, { useState } from 'react';
import './App.css';
import StudentsTab from './components/features/StudentsTab';
import SectionsTab from './components/features/SectionsTab';
import ResultsTab from './components/features/ResultsTab';
import { initialStudents, initialSections, initialResults } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('students');

  // Data State
  const [students, setStudents] = useState(initialStudents);
  const [sections, setSections] = useState(initialSections);
  const [results, setResults] = useState(initialResults);

  const renderContent = () => {
    switch (activeTab) {
      case 'students':
        return <StudentsTab
          students={students}
          setStudents={setStudents}
          sections={sections}
        />;
      case 'sections':
        return <SectionsTab
          sections={sections}
          setSections={setSections}
          students={students}
        />;
      case 'results':
        return <ResultsTab
          results={results}
          setResults={setResults}
          students={students}
        />;
      default:
        return <StudentsTab students={students} setStudents={setStudents} />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content container">
          <h1>Student Result Management System</h1>
          <p>Manage students, sections, and academic results</p>
        </div>
      </header>

      <main className="main-content container">
        <div className="card dashboard-card">
          <div className="tabs-nav">
            <button
              className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              Students
            </button>
            <button
              className={`tab-btn ${activeTab === 'sections' ? 'active' : ''}`}
              onClick={() => setActiveTab('sections')}
            >
              Sections
            </button>
            <button
              className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
              onClick={() => setActiveTab('results')}
            >
              Results
            </button>
          </div>

          <div className="tab-content">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

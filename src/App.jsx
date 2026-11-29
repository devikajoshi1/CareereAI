import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import JobMatcher from './pages/JobMatcher';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import SkillsDetector from './pages/SkillsDetector';
import InterviewPreparation from './pages/InterviewPreparation'

function App() {

  const [resumeText , setResumeText] = useState('');

  return (
   <div className="app-layout">
    <Sidebar/>

    <div className="main-section">
      <Header/>

      <main className="page-content">
  <Routes>

    <Route
      path="/"
      element={<Dashboard />}
    />

    <Route
      path="/resume-analyzer"
      element={<ResumeAnalyzer
            onResumeExtracted={setResumeText}
      />}
    />

    <Route
      path="/job-matcher"
      element={<JobMatcher
              resumeText={resumeText}
      />}
    />

    <Route
      path="/skills-detector"
      element={<SkillsDetector resumeText={resumeText}/>}
    />

    <Route
      path="/interview-preparation"
      element={<InterviewPreparation/>}
    />

    <Route
      path="/mock-interview"
      element={<h1>Mock Interview</h1>}
    />

    <Route
      path="/career-suggestions"
      element={<h1>Career Suggestions</h1>}
    />

  </Routes>
</main>
    </div>
   </div>
  );
}

export default App;
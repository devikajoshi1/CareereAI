import { useState } from 'react';
import { Route, Routes, useLocation, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CareerSuggestions from './pages/CareerSuggestions';
import Dashboard from './pages/Dashboard';
import InterviewPreparation from './pages/InterviewPreparation';
import JobMatcher from './pages/JobMatcher';
import MockInterview from './pages/MockInterview';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import SkillsDetector from './pages/SkillsDetector';
import Profile from './pages/Profile';

function App() {

  const [resumeText , setResumeText] = useState('');

  const location = useLocation();

  return (
   <div className="app-layout">
    <Sidebar/>

    <div className="main-section">
      {location.pathname !== "/" &&(
        <Link to='/' className="back-dashboard-button">
          <ArrowLeft size={18}/>
          Back to Dashboard
        </Link>
      )}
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
      element={<InterviewPreparation resumeText={resumeText} />}
    />

    <Route
      path="/mock-interview"
      element={<MockInterview/>}
    />

    <Route
      path="/career-suggestions"
      element={<CareerSuggestions resumeText={resumeText}/>}
    />
    <Route
      path='/profile'
      element={<Profile/>}
    />

  </Routes>
</main>
    </div>
   </div>
  );
}

export default App;
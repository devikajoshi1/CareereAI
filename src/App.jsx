import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';

function App() {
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
      element={<ResumeAnalyzer/>}
    />

    <Route
      path="/job-matcher"
      element={<h1>Job Matcher</h1>}
    />

    <Route
      path="/skills-detector"
      element={<h1>Skills Detector</h1>}
    />

    <Route
      path="/interview-preparation"
      element={<h1>Interview Preparation</h1>}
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
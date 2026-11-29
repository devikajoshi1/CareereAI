import { useState } from 'react';
import { Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import './SkillsDetector.css';

function SkillsDetector({ resumeText }) {
  const [detectedSkills, setDetectedSkills] = useState([]);

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React',
    'Bootstrap', 'Java', 'Spring Boot',
    'SQL', 'MySQL', 'Python', 'Node.js',
    'Git', 'REST API'
  ];

  function handleDetectSkills() {
    if (!resumeText) {
      setDetectedSkills([]);
      return;
    }

    const normalizedResume = resumeText.toLowerCase();

    const foundSkills = skills.filter((skill) =>
      normalizedResume.includes(skill.toLowerCase())
    );

    setDetectedSkills(foundSkills);
  }

  return (
    <div className="skills-detector">

      <div className="skills-heading">
        <h1>Skills Detector</h1>
        <p>Discover the technical skills mentioned in your resume.</p>
      </div>

      <div className="skills-card">
        <div className="skills-icon">
          <Sparkles size={25} />
        </div>

        <h2>Analyze Your Skills</h2>

        <p>
          Upload your resume in Resume Analyzer
          to discover your technical skills.
        </p>

        <button
          className="detect-button"
          onClick={handleDetectSkills}
        >
          Detect My Skills
        </button>
      </div>

      {!resumeText && (
        <p className="skills-message">
          Please upload your resume first.
        </p>
      )}

      {detectedSkills.length > 0 && (
        <div className="detected-skills">
          <h2>
            <CheckCircle size={21} />
            Detected Skills
          </h2>

          <p>
            We found {detectedSkills.length} skills in your resume.
          </p>

          <div className="skills-list">
            {detectedSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {resumeText && detectedSkills.length === 0 && (
        <div className="skills-message">
          <AlertCircle size={18} />
          Click Detect My Skills to analyze your resume.
        </div>
      )}

    </div>
  );
}

export default SkillsDetector;
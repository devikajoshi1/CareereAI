import { useState } from 'react';
import {
  BriefcaseBusiness,
  Sparkles,
  BookOpen,
} from 'lucide-react';

import './CareerSuggestions.css';

const careerPaths = [
  {
    title: 'Frontend Developer',
    skills: ['html', 'css', 'javascript', 'react', 'bootstrap'],
    learn: ['TypeScript', 'Next.js', 'Redux'],
    description: 'Build websites and interactive user interfaces.',
  },
  {
    title: 'Java Developer',
    skills: ['java', 'spring boot', 'sql', 'mysql'],
    learn: ['Hibernate', 'Spring Security', 'Microservices'],
    description: 'Build backend applications using Java.',
  },
  {
    title: 'Full Stack Developer',
    skills: ['react', 'javascript', 'java', 'sql', 'rest api'],
    learn: ['Spring Boot', 'Node.js', 'System Design'],
    description: 'Work on both frontend and backend development.',
  },
];

function CareerSuggestions({ resumeText }) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const resume = resumeText.toLowerCase();

  const suggestions = careerPaths
    .map((career) => {
      const matchedSkills = career.skills.filter((skill) =>
        resume.includes(skill)
      );

      return {
        ...career,
        matchedSkills,
      };
    })
    .filter((career) => career.matchedSkills.length > 0)
    .sort(
      (a, b) =>
        b.matchedSkills.length - a.matchedSkills.length
    );

  return (
    <div className="career-suggestions">
      <div className="career-heading">
        <h1>Career Suggestions</h1>
        <p>Discover career paths based on your resume skills.</p>
      </div>

      <div className="career-intro">
        <div className="career-icon">
          <Sparkles size={25} />
        </div>

        <h2>Find Your Career Direction</h2>

        <p>
          Explore career opportunities that match your
          existing technical skills.
        </p>

        <button
          onClick={() => setShowSuggestions(true)}
          disabled={!resumeText.trim()}
        >
          <BriefcaseBusiness size={17} />
          Explore Careers
        </button>

        {!resumeText.trim() && (
          <p className="career-warning">
            Please upload your resume in Resume Analyzer first.
          </p>
        )}
      </div>

      {showSuggestions && (
        <div className="career-results">
          <h2>Recommended Career Paths</h2>

          {suggestions.length > 0 ? (
            suggestions.map((career) => (
              <div className="career-card" key={career.title}>
                <h3>{career.title}</h3>

                <p>{career.description}</p>

                <h4>Your Matching Skills</h4>

                <div className="career-skills">
                  {career.matchedSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <h4>
                  <BookOpen size={16} />
                  Skills to Learn
                </h4>

                <div className="career-skills learning-skills">
                  {career.learn.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p>
              No matching career paths found.
              Try uploading a resume with more technical skills.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default CareerSuggestions;
import { useState } from "react";
import { askGemini } from "../services/aiService";
import "./JobMatcher.css";

function JobMatcher({ resumeText }) {
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  async function handleAnalyze() {
    setError("");
    setAnalysis(null);

    if (!resumeText) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    const prompt = `
You are an experienced technical recruiter.

Compare the candidate's resume with the job description.

STRICT RULES:
- Use only facts explicitly supported by the resume.
- Never invent skills, qualifications, projects or experience.
- Internships count as valid professional experience.
- Do not invent internship duration, location or responsibilities.
- Do not assume a graduation date or CGPA.
- Do not treat a missing detail as a confirmed fact.
- For every matching skill, provide an exact short evidence
  phrase from the resume.
- If information is unavailable, write "Not mentioned in resume".
- Do not calculate or provide a match percentage.

Return ONLY valid JSON. Do not use Markdown code fences.

Use exactly this structure:

{
  "requiredSkills": [
    "Skill name"
  ],
  "matchingSkills": [
    {
      "skill": "Skill name",
      "evidence": "Exact supporting phrase from resume"
    }
  ],
  "experience": {
    "jobRequirement": "Experience required by the job",
    "resumeEvidence": "What the resume actually says",
    "assessment": "Comparison of both"
  },
  "qualification": {
    "jobRequirement": "Required qualification",
    "resumeEvidence": "What the resume actually says",
    "assessment": "Comparison of both"
  },
  "suggestions": [
    "Specific improvement suggestion"
  ],
  "recommendation": "Final application recommendation"
}

Candidate Resume:
${resumeText}

Job Description:
${jobDescription}
`;

    try {
      setIsAnalyzing(true);

      const result = await askGemini(prompt);

      // Remove Markdown code fences if Gemini adds them.
      const cleanResult = result
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      const parsedResult = JSON.parse(cleanResult);

      const requiredSkills = parsedResult.requiredSkills || [];
      const matchingSkills = parsedResult.matchingSkills || [];

      // Keep only matching skills with supporting evidence.
      const verifiedMatches = matchingSkills.filter((item) => {
        const isRequired = requiredSkills.some(
          (skill) =>
            skill.toLowerCase() === item.skill.toLowerCase()
        );

        return (
          isRequired &&
          item.evidence &&
          item.evidence !== "Not mentioned in resume"
        );
      });

      // Remove duplicate required skills.
      const uniqueRequiredSkills = [
        ...new Set(
          requiredSkills.map((skill) => skill.toLowerCase())
        ),
      ];

      const matchScore =
        uniqueRequiredSkills.length > 0
          ? Math.round(
              (verifiedMatches.length / uniqueRequiredSkills.length) *
                100
            )
          : 0;

      setAnalysis({
        ...parsedResult,
        matchingSkills: verifiedMatches,
        matchScore,
      });
    } catch (err) {
      console.error("Job Matcher Error:", err);

      setError(
        "Unable to analyze the job description. Please try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  const matchingSkillNames = analysis
    ? analysis.matchingSkills.map((item) => item.skill.toLowerCase())
    : [];

  const missingSkills = analysis
    ? analysis.requiredSkills.filter(
        (skill) =>
          !matchingSkillNames.includes(skill.toLowerCase())
      )
    : [];

  return (
    <div className="job-matcher">
      <div className="job-matcher-heading">
        <h1>AI Job Matcher</h1>

        <p>
          Compare your resume with a job description and discover
          how well you match.
        </p>
      </div>

      <div className="matcher-container">
        <div className="matcher-card">
          <h2>Your Resume</h2>

          {resumeText ? (
            <p className="resume-status">
              Your resume is uploaded and ready for matching.
            </p>
          ) : (
            <p className="resume-status">
              No resume found. Please upload your resume first.
            </p>
          )}
        </div>

        <div className="matcher-card">
          <h2>Job Description</h2>

          <p>Paste the job description below.</p>

          <textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(event) =>
              setJobDescription(event.target.value)
            }
          />
        </div>
      </div>

      <button
        className="analyze-button"
        onClick={handleAnalyze}
        disabled={isAnalyzing}
      >
        {isAnalyzing
          ? "Analyzing Job Match..."
          : "Analyze Job Match"}
      </button>

      {isAnalyzing && (
        <p>Please wait while Gemini analyzes your resume.</p>
      )}

      {error && (
        <p className="matcher-error">{error}</p>
      )}

      {analysis && (
        <div className="analysis-results">
          <h2>AI Job Match Results</h2>

          <div className="match-score">
            <h3>{analysis.matchScore}%</h3>
            <p>Resume Match Score</p>
          </div>

          <div className="skills-results">
            <div>
              <h3>Matching Skills</h3>

              {analysis.matchingSkills.length > 0 ? (
                analysis.matchingSkills.map((item) => (
                  <div key={item.skill}>
                    <span>{item.skill}</span>
                    <p>Evidence: {item.evidence}</p>
                  </div>
                ))
              ) : (
                <p>No matching skills found.</p>
              )}
            </div>

            <div>
              <h3>Missing Skills</h3>

              {missingSkills.length > 0 ? (
                missingSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))
              ) : (
                <p>No missing skills identified.</p>
              )}
            </div>
          </div>

          <div className="analysis-content">
            <h3>Experience Comparison</h3>
            <p>
              <strong>Job requirement:</strong>{" "}
              {analysis.experience.jobRequirement}
            </p>
            <p>
              <strong>Resume evidence:</strong>{" "}
              {analysis.experience.resumeEvidence}
            </p>
            <p>
              <strong>Assessment:</strong>{" "}
              {analysis.experience.assessment}
            </p>

            <h3>Qualification Comparison</h3>
            <p>
              <strong>Job requirement:</strong>{" "}
              {analysis.qualification.jobRequirement}
            </p>
            <p>
              <strong>Resume evidence:</strong>{" "}
              {analysis.qualification.resumeEvidence}
            </p>
            <p>
              <strong>Assessment:</strong>{" "}
              {analysis.qualification.assessment}
            </p>

            <h3>Resume Improvement Suggestions</h3>

            {analysis.suggestions.map((suggestion, index) => (
              <p key={index}>• {suggestion}</p>
            ))}

            <h3>Final Recommendation</h3>
            <p>{analysis.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobMatcher;
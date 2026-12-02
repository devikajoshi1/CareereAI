import { useState } from "react";
import {
    Sparkles,
    CheckCircle,
    AlertCircle,
} from "lucide-react";

import { askGemini } from "../services/aiService";
import "./SkillsDetector.css";

function SkillsDetector({ resumeText }) {
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    async function handleDetectSkills() {
        setError("");
        setAnalysis(null);

        if (!resumeText) {
            setError("Please upload your resume first.");
            return;
        }

        // Get career goal from My Profile
        let careerGoal = "Not specified";

        try {
            const savedProfile = localStorage.getItem("careerAIProfile");

            if (savedProfile) {
                const profile = JSON.parse(savedProfile);
                careerGoal = profile.careerGoal || "Not specified";
            }
        } catch (err) {
            console.error("Profile Error:", err);
        }

        const prompt = `
You are an experienced technical recruiter and career advisor.

Analyze the candidate's resume and identify their skills.

Candidate's career goal: ${careerGoal}

IMPORTANT RULES:
- Identify only skills supported by the resume.
- Do not invent skills or experience.
- Do not assume a skill just because it is commonly used.
- Provide a short evidence phrase from the resume for every detected skill.
- Separate technical skills and soft skills.
- Do not assume proficiency levels.
- Recommend useful skills to learn based on the candidate's career goal.
- Recommended skills must not be presented as skills the candidate already knows.

Return ONLY valid JSON. Do not use Markdown code fences.

Use this structure:

{
  "technicalSkills": [
    {
      "skill": "React.js",
      "evidence": "Exact phrase from resume"
    }
  ],
  "softSkills": [
    {
      "skill": "Communication",
      "evidence": "Exact phrase from resume"
    }
  ],
  "recommendedSkills": [
    "Skill name"
  ],
  "learningSuggestions": [
    "Specific learning suggestion"
  ],
  "summary": "Short summary of the candidate's skills"
}

CANDIDATE RESUME:
${resumeText}
`;

        try {
            setIsAnalyzing(true);

            const result = await askGemini(prompt);

            const cleanResult = result
                .replace(/```json/gi, "")
                .replace(/```/g, "")
                .trim();

            const parsedResult = JSON.parse(cleanResult);

            setAnalysis(parsedResult);


            // Save detected skill counts for Dashboard
            localStorage.setItem(
                "careerAISkillsAnalysis",
                JSON.stringify({
                    technicalSkillsCount: parsedResult.technicalSkills.length,
                    softSkillsCount: parsedResult.softSkills.length,
                    totalSkills:
                        parsedResult.technicalSkills.length +
                        parsedResult.softSkills.length,
                    completedAt: new Date().toISOString(),
                })
            );
        } catch (err) {
            console.error("Skills Detector Error:", err);

            setError(
                "Unable to analyze your skills right now. Please try again."
            );

        } finally {
            setIsAnalyzing(false);
        }
    }

    return (
        <div className="skills-detector">

            <div className="skills-heading">
                <h1>AI Skills Detector</h1>

                <p>
                    Discover your strengths and identify skills
                    you can learn for your career.
                </p>
            </div>

            <div className="skills-card">

                <div className="skills-icon">
                    <Sparkles size={25} />
                </div>

                <h2>Analyze Your Skills</h2>

                <p>
                    Let AI identify your technical skills,
                    soft skills and learning opportunities.
                </p>

                <button
                    className="detect-button"
                    onClick={handleDetectSkills}
                    disabled={isAnalyzing}
                >
                    {isAnalyzing
                        ? "Analyzing Skills..."
                        : "Detect My Skills"}
                </button>

            </div>

            {!resumeText && (
                <p className="skills-message">
                    <AlertCircle size={18} />
                    Please upload your resume first.
                </p>
            )}

            {isAnalyzing && (
                <p className="skills-message">
                    Gemini is analyzing your resume. Please wait...
                </p>
            )}

            {error && (
                <p className="skills-message">
                    <AlertCircle size={18} />
                    {error}
                </p>
            )}

            {analysis && (
                <div className="detected-skills">

                    <h2>
                        <CheckCircle size={21} />
                        Your Skills Analysis
                    </h2>

                    <p>{analysis.summary}</p>

                    <div className="skills-result-group">

                        <h3>Technical Skills</h3>

                        {analysis.technicalSkills.map((item, index) => (
                            <div key={index} className="skill-evidence">
                                <span>{item.skill}</span>
                                <p>Evidence: {item.evidence}</p>
                            </div>
                        ))}

                    </div>

                    <div className="skills-result-group">

                        <h3>Soft Skills</h3>

                        {analysis.softSkills.map((item, index) => (
                            <div key={index} className="skill-evidence">
                                <span>{item.skill}</span>
                                <p>Evidence: {item.evidence}</p>
                            </div>
                        ))}

                    </div>

                    <div className="skills-result-group">

                        <h3>Recommended Skills to Learn</h3>

                        <div className="skills-list">
                            {analysis.recommendedSkills.map((skill, index) => (
                                <span key={index}>{skill}</span>
                            ))}
                        </div>

                    </div>

                    <div className="skills-result-group">

                        <h3>Learning Suggestions</h3>

                        {analysis.learningSuggestions.map((suggestion, index) => (
                            <p key={index}>
                                {index + 1}. {suggestion}
                            </p>
                        ))}

                    </div>

                </div>
            )}

        </div>
    );
}

export default SkillsDetector;
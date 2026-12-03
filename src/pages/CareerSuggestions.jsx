import {
    BookOpen,
    BriefcaseBusiness,
    Sparkles,
} from 'lucide-react';

import { useState } from 'react';
import { askGemini } from '../services/aiService';

import './CareerSuggestions.css';


function calculateReadinessScore(career) {
    const matchedCount = career.matchedSkills?.length || 0;
    const learningCount = career.learn?.length || 0;

    const totalSkills = matchedCount + learningCount;

    if (totalSkills === 0) {
        return 0;
    }

    return Math.round(
        (matchedCount / totalSkills) * 100
    );
}


function CareerSuggestions({ resumeText }) {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [aiSuggestions, setAiSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


    async function handleExploreCareers() {
        if (!resumeText.trim()) return;

        setLoading(true);
        setError('');
        setShowSuggestions(false);

        try {
            const savedProfile = JSON.parse(
                localStorage.getItem('careerAIProfile') || '{}'
            );

            const prompt = `
                Analyze the following resume and recommend
                3 suitable career paths for this candidate.

                Resume:
                ${resumeText}

                Candidate Profile:
                - Career Goal: ${savedProfile.careerGoal || 'Not specified'}
                - Experience Level: ${savedProfile.experience || 'Not specified'}
                - Technical Skills: ${savedProfile.skills || 'Not specified'}

                Return only a valid JSON array.

                Prioritize the candidate's selected career goal.

                Recommend roles suitable for their experience level.
                If the candidate is a fresher, focus on entry-level
                jobs and realistic career paths.

                Do not recommend senior-level roles to freshers.
                Consider both resume skills and profile information.

                Do not include markdown or explanations outside JSON.

                Each career must contain:
                - title
                - description
                - matchedSkills (skills found in the resume)
                - learn (skills the candidate should learn next)

                Example format:
                [
                    {
                        "title": "Frontend Developer",
                        "description": "Build interactive websites.",
                        "matchedSkills": ["React", "JavaScript"],
                        "learn": ["TypeScript", "Next.js"]
                    }
                ]
            `;

            const response = await askGemini(prompt);

            const cleanedResponse = response
                .replace(/```json/gi, '')
                .replace(/```/g, '')
                .trim();

            const results = JSON.parse(cleanedResponse);

            if (!Array.isArray(results)) {
                throw new Error('Invalid AI response');
            }

            setAiSuggestions(results);
            setShowSuggestions(true);

        } catch (error) {
            console.error('Career Suggestions Error:', error);

            setError(
                'Unable to generate career suggestions. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="career-suggestions">

            <div className="career-heading">
                <h1>Career Suggestions</h1>
                <p>
                    Discover career paths based on your resume skills.
                </p>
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
                    onClick={handleExploreCareers}
                    disabled={!resumeText.trim() || loading}
                >
                    <BriefcaseBusiness size={17} />

                    {loading
                        ? 'Generating Suggestions...'
                        : 'Explore Careers'}
                </button>


                {loading && (
                    <p className="career-warning">
                        <Sparkles size={16} />
                        AI is analyzing your resume...
                    </p>
                )}

                {error && (
                    <p className="career-warning">
                        {error}
                    </p>
                )}

                {!resumeText.trim() && (
                    <p className="career-warning">
                        Please upload your resume in Resume Analyzer first.
                    </p>
                )}

            </div>


            {showSuggestions && (
                <div className="career-results">

                    <h2>Recommended Career Paths</h2>

                    {aiSuggestions.length > 0 ? (

                        aiSuggestions.map((career, index) => {

                            const matchedSkills =
                                Array.isArray(career.matchedSkills)
                                    ? career.matchedSkills
                                    : [];

                            const learningSkills =
                                Array.isArray(career.learn)
                                    ? career.learn
                                    : [];

                            const readinessScore =
                                calculateReadinessScore(career);

                            return (

                                <div
                                    className="career-card"
                                    key={`${career.title}-${index}`}
                                >

                                    {/* Career Readiness */}

                                    <div className="readiness-section">

                                        <div className="readiness-heading">

                                            <h4>Career Readiness</h4>

                                            <span>
                                                {readinessScore}%
                                            </span>

                                        </div>

                                        <div className="readiness-progress">

                                            <div
                                                className="readiness-progress-fill"
                                                style={{
                                                    width: `${readinessScore}%`,
                                                }}
                                            ></div>

                                        </div>

                                    </div>


                                    {/* Career Information */}

                                    <h3>{career.title}</h3>

                                    <p>{career.description}</p>


                                    {/* Matching Skills */}

                                    <h4>Your Matching Skills</h4>

                                    <div className="career-skills">

                                        {matchedSkills.map((skill) => (
                                            <span key={skill}>
                                                {skill}
                                            </span>
                                        ))}

                                    </div>


                                    {/* Your Strengths */}

                                    <div className="career-strengths">

                                        <h4>Your Strengths</h4>

                                        <p>
                                            You already have {matchedSkills.length}
                                            {' '}relevant skills for this career.
                                        </p>

                                    </div>


                                    {/* Skills to Learn */}

                                    <h4>
                                        <BookOpen size={16} />
                                        Skills to Learn
                                    </h4>

                                    <div className="career-skills learning-skills">

                                        {learningSkills.map((skill) => (
                                            <span key={skill}>
                                                {skill}
                                            </span>
                                        ))}

                                    </div>


                                    {/* Missing Skills */}

                                    <div className="career-gaps">

                                        <p>
                                            <strong>
                                                {learningSkills.length} skills
                                            </strong>
                                            {' '}to develop to strengthen your
                                            profile for this role.
                                        </p>

                                    </div>

                                </div>

                            );

                        })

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
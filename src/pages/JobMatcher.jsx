import { useState } from "react";
import "./JobMatcher.css";

function JobMatcher({resumeText}){

    const[jobDescription, setJobDescription] = useState('');
    const[analysis, setAnalysis] = useState(null);
    const[error, setError] = useState('');

    function handleAnalyze(){
        setError('');
        setAnalysis(null);

        if(!resumeText){
            setError('Please upload your resume first.');
            return;
        }

        if(!jobDescription.trim()){
            setError('Please enter a job description.');
            return;
        }

        const skills = [
            'React', 'JavaScript', 'HTML', 'CSS', 'Java', 'Spring Boot', 'SQL', 'Python', 'Bootstrap',
            'Node.js', 'MySQL', 'Git', 'REST API'
        ];

        const normalizedResume = resumeText.toLowerCase();
        const normalizedJob = jobDescription.toLocaleLowerCase();

        //find skills mention in the job description
        const requiredSkills = skills.filter((skill)=>
            normalizedJob.includes(skill.toLocaleLowerCase())
        );

        //find skills available in the resume
        const matchingSkills = requiredSkills.filter((skill)=>
            normalizedResume.includes(skill.toLocaleLowerCase())
        );

        //find the missing skills
        const missingSkills = requiredSkills.filter((skill)=>
            !normalizedResume.includes(skill.toLocaleLowerCase())
        );

        if(requiredSkills.length === 0){
            setError('No recognized skills found in the job description.');
            return;
        }

        //calculate match percentage
        const matchScore = Math.round(
            (matchingSkills.length / requiredSkills.length) * 100
        );

        //store the result
        setAnalysis({
            matchScore,
            matchingSkills,
            missingSkills
        });
    }

    return(
        <div className="job-matcher">
            <div className="job-matcher-heading">
                <h1>AI Job Matcher</h1>

                <p>
                    Compare your resume with a job description and discover how well you match.
                </p>
            </div>

            <div className="matcher-container">
                <div className="matcher-card">
                    <h2>Your Resume</h2>

                {resumeText ? (
                    <p className="resume-status">
                        Your resume is uploaded and ready for matching.
                    </p>
                    ):(
                        <p className="resume-status">
                            No resume found. Please upload your resume first.
                        </p>
                    )
                }
                   
                </div>

                <div className="matcher-card">
                    <h2>Job Description</h2>
                    <p>Paste the job description below.</p>
                    <textarea placeholder="Paste the job description here..."
                        value={jobDescription}
                        onChange={(event)=>setJobDescription(event.target.value)}
                    ></textarea>
                </div>
            </div>

            <button className="analyze-button"
                onClick={handleAnalyze}
            >
                Analyzer Job Match
            </button>

            {error &&(
                <p className="matcher-error">
                    {error}
                </p>
            )}

            {analysis && (
                <div className="analysis-results">
                    <h2>Job Matcher Results</h2>

                    <div className="match-score">
                        <h3>{analysis.matchScore}%</h3>
                        <p>Resume Match Score</p>
                    </div>
                    <div className="skills-results">
                        <div>
                            <h3>Matching skills</h3>
                            {analysis.matchingSkills.map((skill)=>(
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                        <div>
                            <h3>Missing Skills</h3>
                            {analysis.missingSkills.map((skill)=>(
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            )

            }

        </div>
    );
}

export default JobMatcher;
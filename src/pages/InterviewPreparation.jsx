import { useState } from "react";
import { Sparkles, MessageSquare } from 'lucide-react';
import "./InterviewPreparation.css";

const questionBank = {
    'React Developer': [
        'What is React.js?',
        'What are components in React?',
        'What is the difference between props and state?',
        'What is the useState hook?',
        'What is the useEffect hook?',
        'What is React Router?',
        'What is the Virtual DOM?',
        'What is conditional rendering?'
    ],

    'Java Developer': [
        'What is Java?',
        'What is the difference between JDK, JRE and JVM?',
        'What are OOP concepts?',
        'What is inheritance?',
        'What is polymorphism?',
        'What is exception handling?',
        'What is the difference between ArrayList and LinkedList?',
        'What is Spring Boot?'
    ],

    'Full Stack Developer': [
        'What is frontend development?',
        'What is backend development?',
        'What is REST API?',
        'What is React?',
        'What is Spring Boot?',
        'What is SQL?',
        'What is the difference between GET and POST?',
        'How does frontend communicate with backend?'
    ],

    'Frontend Developer': [
        'What is HTML?',
        'What is CSS Flexbox?',
        'What is JavaScript?',
        'What is DOM manipulation?',
        'What is responsive web design?',
        'What is Bootstrap?',
        'What is the difference between let, const and var?',
        'What is an API?'
    ]
};

const experienceQuestions = {
    Fresher: [
        'Explain the basic concepts of object-oriented programming.',
        'What is the difference between frontend and backend development?',
        'How do you debug an error in your code?',
        'What is the purpose of Git and GitHub?',
        'Explain a project you have worked on.'
    ],

    '1-2 Years': [
        'How do you optimize application performance?',
        'How do you handle API errors in an application?',
        'Explain a challenging bug you have fixed.',
        'How do you manage application state?',
        'How do you write reusable and maintainable code?'
    ],

    '3-5 Years': [
        'How would you design a scalable application?',
        'How do you improve application architecture?',
        'How do you handle security vulnerabilities?',
        'How do you review code written by other developers?',
        'How would you handle a major production issue?'
    ]
};

function InterviewPreparation() {
    const [jobRole, setJobRole] = useState('React Developer');
    const [experience, setExperience] = useState('Fresher');
    const [questions, setQuestions] = useState([]);

    function handleGenerate() {
        const roleQuestions = questionBank[jobRole];
        const levelQuestions = experienceQuestions[experience];

        if (!roleQuestions || !levelQuestions) {
            return;
        }

        // Select three role-specific questions
        const selectedRoleQuestions = [...roleQuestions]
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        // Select two experience-based questions
        const selectedLevelQuestions = [...levelQuestions]
            .sort(() => Math.random() - 0.5)
            .slice(0, 2);

        // Combine all five questions
        const finalQuestions = [
            ...selectedRoleQuestions,
            ...selectedLevelQuestions
        ].sort(() => Math.random() - 0.5);

        setQuestions(finalQuestions);
    }

    return (
        <div className="interview-preparation">
            <div className="interview-heading">
                <h1>Interview Preparation</h1>
                <p>
                    Prepare for your next interview with personalized questions.
                </p>
            </div>
            <div className="interview-form">
                <div className="interview-icon">
                    <Sparkles size={25} />
                </div>

                <h2>Generate Interview Questions</h2>
                <p>Select your job role and experience level.</p>
                <label>Job Role</label>
                <select value={jobRole}
                    onChange={(event) => setJobRole(event.target.value)}
                >
                    <option>React Developer</option>
                    <option>Java Developer</option>
                    <option>Full Stack Developer</option>
                    <option>Frontend Developer</option>
                </select>

                <label>Experience Level</label>
                <select value={experience}
                    onChange={(event) => setExperience(event.target.value)}
                >
                    <option>Fresher</option>
                    <option>1-2 Years</option>
                    <option>3-5 Years</option>
                </select>

                <button className="generate-button" onClick={handleGenerate}>
                    <Sparkles size={17} />
                    Generate Questions
                </button>
            </div>

            {questions.length > 0 && (
                <div className="generate-questions">
                    <h2>
                        <MessageSquare size={21} />
                        Your Interview Questions
                    </h2>

                    {questions.map((question, index) => (
                        <div className="question-card" key={index}>
                            <span>Question {index + 1}</span>
                            <p>{question}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default InterviewPreparation;
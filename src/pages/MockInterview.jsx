import { useState } from "react";

import {
    Mic,
    Play,
    MessageSquare,
    Sparkles,
} from "lucide-react";

import { askGemini } from "../services/aiService";

import "./MockInterview.css";

function MockInterview() {
    // Interview states
    const [jobRole, setJobRole] = useState("React Developer");

    const [isStarted, setIsStarted] = useState(false);

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [questions, setQuestions] = useState([]);

    const [answer, setAnswer] = useState("");

    const [answers, setAnswers] = useState([]);

    const [evaluations, setEvaluations] = useState([]);

    const [isCompleted, setIsCompleted] = useState(false);

    const [isGenerating, setIsGenerating] = useState(false);

    const [isEvaluating, setIsEvaluating] = useState(false);

    const [error, setError] = useState("");

    // Start interview
    async function handleStartInterview() {
        setError("");
        setIsGenerating(true);

        setQuestions([]);
        setAnswers([]);
        setEvaluations([]);
        setAnswer("");

        setCurrentQuestion(0);
        setIsCompleted(false);
        setIsStarted(false);
        const prompt = `
You are a friendly technical interviewer interviewing a fresher.

JOB ROLE: ${jobRole}
EXPERIENCE LEVEL: Fresher

Generate exactly 5 unique questions.

Follow this structure:

1. BASIC CONCEPT
Ask about a fundamental concept related to the selected job role.

2. TECHNICAL KNOWLEDGE
Ask about an important beginner-level technology or concept.

3. SIMPLE PRACTICAL TASK
Ask the candidate to write or explain a small piece of code.

4. BASIC REAL-WORLD SCENARIO
Ask how the candidate would solve a simple development problem.

5. PROJECT DISCUSSION
Ask how the candidate would build or explain a small application.

IMPORTANT RULES:
- Questions must be suitable for freshers.
- Focus on commonly asked fresher interview questions.
- Use simple English.
- Start easy and gradually increase difficulty.
- Avoid advanced algorithms and complex architecture.
- For React, focus on JSX, components, props, state,
  useState, events, forms and lists.
- Do not ask about debouncing, custom hooks,
  advanced optimization or complex performance issues.
- Do not assume the candidate has professional experience.
- Do not invent projects or personal experience.
- Keep each question clear and concise.

Return ONLY valid JSON without Markdown code fences.

{
  "questions": [
    {
      "question": "Interview question"
    }
  ]
}
`;
        try {
            const result = await askGemini(prompt);

            const cleanResult = result
                .replace(/```json/gi, "")
                .replace(/```/g, "")
                .trim();

            const parsedResult = JSON.parse(cleanResult);

            if (
                !Array.isArray(parsedResult.questions) ||
                parsedResult.questions.length !== 5 ||
                parsedResult.questions.some(
                    (item) =>
                        typeof item.question !== "string" ||
                        !item.question.trim()
                )
            ) {
                throw new Error("Invalid question response");
            }

            setQuestions(parsedResult.questions);
            setIsStarted(true);

        } catch (err) {
            console.error("Mock Interview Error:", err);

            setError(
                "Unable to generate interview questions. Please try again."
            );

        } finally {
            setIsGenerating(false);
        }
    }

    // Submit and evaluate answer
    async function handleSubmitAnswer() {
        if (!answer.trim()) {
            return;
        }

        setError("");
        setIsEvaluating(true);

        const currentQuestionText =
            questions[currentQuestion].question;

        const prompt = `
You are an experienced technical interviewer.

Evaluate the candidate's answer fairly.

JOB ROLE: ${jobRole}

EXPERIENCE LEVEL: Fresher

INTERVIEW QUESTION:
${currentQuestionText}

CANDIDATE ANSWER:
${answer}

Evaluate based on:

1. Technical correctness.
2. Understanding of the concept.
3. Completeness.
4. Clarity.

IMPORTANT RULES:

- Give a score between 0 and 10.
- Give marks only for correct information.
- Be supportive towards beginners.
- Do not expect advanced knowledge from a fresher.
- Explain what the candidate answered correctly.
- Explain what is missing or incorrect.
- Give practical improvement suggestions.
- Provide a beginner-friendly ideal answer.
- Do not invent information about the candidate.

Return ONLY valid JSON without Markdown code fences.

Use this structure:

{
  "score": 8,
  "strengths": [
    "Correct explanation of the concept"
  ],
  "improvements": [
    "Explain the concept with an example"
  ],
  "suggestedAnswer": "A better interview answer"
}
`;

        try {
            const result = await askGemini(prompt);

            const cleanResult = result
                .replace(/```json/gi, "")
                .replace(/```/g, "")
                .trim();

            const parsedResult = JSON.parse(cleanResult);

            if (
                typeof parsedResult.score !== "number" ||
                !Number.isFinite(parsedResult.score) ||
                parsedResult.score < 0 ||
                parsedResult.score > 10 ||
                !Array.isArray(parsedResult.strengths) ||
                !Array.isArray(parsedResult.improvements) ||
                typeof parsedResult.suggestedAnswer !== "string"
            ) {
                throw new Error("Invalid evaluation response");
            }

            const updatedAnswers = [
                ...answers,
                answer,
            ];

            const updatedEvaluations = [
                ...evaluations,
                parsedResult,
            ];

            setAnswers(updatedAnswers);
            setEvaluations(updatedEvaluations);

            setAnswer("");

         
            // Check whether all questions are answered
            if (currentQuestion === questions.length - 1) {
                setIsCompleted(true);

                // Calculate this interview's average score
                const currentInterviewScore =
                    updatedEvaluations.reduce(
                        (total, item) => total + item.score,
                        0
                    ) / updatedEvaluations.length;

                // Get previously saved interview statistics
                const savedStats = JSON.parse(
                    localStorage.getItem("careerAIMockInterviewStats") || "{}"
                );

                const completedInterviews =
                    (savedStats.completedInterviews || 0) + 1;

                const totalScore =
                    (savedStats.totalScoreAcrossInterviews || 0) +
                    currentInterviewScore;

                // Save updated statistics
                localStorage.setItem(
                    "careerAIMockInterviewStats",
                    JSON.stringify({
                        completedInterviews,
                        latestScore: Number(currentInterviewScore.toFixed(1)),
                        totalScoreAcrossInterviews: totalScore,
                        averageScore: Number(
                            (totalScore / completedInterviews).toFixed(1)
                        ),
                        completedAt: new Date().toISOString(),
                    })
                );

            } else {
                setCurrentQuestion((previous) => previous + 1);
            }

        } catch (err) {
            console.error("Answer Evaluation Error:", err);

            setError(
                "Unable to evaluate your answer. Please try again."
            );

        } finally {
            setIsEvaluating(false);
        }
    }

    // Calculate final interview score
    const totalScore = evaluations.reduce(
        (total, item) => total + item.score,
        0
    );

    const averageScore =
        evaluations.length > 0
            ? (totalScore / evaluations.length).toFixed(1)
            : 0;

    return (
        <div className="mock-interview">

            {/* Page Heading */}

            <div className="mock-interview-heading">
                <h1>AI Mock Interview</h1>

                <p>
                    Practice interviews and improve your confidence.
                </p>
            </div>

            {/* Start Interview Section */}

            {!isStarted && !isCompleted && (

                <div className="mock-interview-card">

                    <div className="mock-interview-icon">
                        <Mic size={26} />
                    </div>

                    <h2>Start Your Mock Interview</h2>

                    <p>
                        Select your job role to begin your interview practice.
                    </p>

                    <label>Choose Job Role</label>

                    <select
                        value={jobRole}
                        onChange={(event) =>
                            setJobRole(event.target.value)
                        }
                    >
                        <option>React Developer</option>
                        <option>Java Developer</option>
                        <option>Frontend Developer</option>
                        <option>Full Stack Developer</option>
                    </select>

                    <button
                        onClick={handleStartInterview}
                        disabled={isGenerating}
                    >
                        <Play size={17} />

                        {isGenerating
                            ? "Preparing..."
                            : "Start Interview"}
                    </button>

                    {isGenerating && (
                        <p>
                            Gemini is preparing your interview questions...
                        </p>
                    )}

                    {error && (
                        <p className="interview-error">
                            {error}
                        </p>
                    )}

                </div>
            )}

            {/* Interview Questions */}

            {isStarted && !isCompleted && (

                <div className="mock-interview-card">

                    <div className="interview-progress">
                        Question {currentQuestion + 1} of{" "}
                        {questions.length}
                    </div>

                    <h2>
                        <MessageSquare size={21} />
                        Interview Question
                    </h2>

                    <div className="interview-question">
                        {questions[currentQuestion]?.question}
                    </div>

                    <label>Your Answer</label>

                    <textarea
                        placeholder="Type your answer here..."
                        value={answer}
                        onChange={(event) =>
                            setAnswer(event.target.value)
                        }
                        disabled={isEvaluating}
                    />

                    <button
                        onClick={handleSubmitAnswer}
                        disabled={!answer.trim() || isEvaluating}
                    >
                        {isEvaluating
                            ? "Evaluating Answer..."
                            : "Submit Answer"}
                    </button>

                    {isEvaluating && (
                        <p>
                            Gemini is evaluating your answer. Please wait...
                        </p>
                    )}

                    {error && (
                        <p className="interview-error">
                            {error}
                        </p>
                    )}

                </div>
            )}

            {/* Interview Completed */}

            {isCompleted && (

                <div className="mock-interview-card completion-card">

                    <div className="mock-interview-icon">
                        <Sparkles size={26} />
                    </div>

                    <h2>Interview Completed!</h2>

                    <p>
                        Great job! You completed all {answers.length} questions.
                    </p>

                    {/* Overall Score */}

                    <div className="interview-score">
                        <h3>Your Overall Score</h3>

                        <h2>
                            {averageScore} / 10
                        </h2>

                        <p>
                            Average score across {evaluations.length} answers
                        </p>
                    </div>

                    {/* Answer Review */}

                    <div className="answer-review">

                        <h3>Your Interview Feedback</h3>

                        {answers.map((userAnswer, index) => (

                            <div
                                className="answer-review-card"
                                key={index}
                            >

                                <h4>
                                    Question {index + 1}
                                </h4>

                                <p className="review-question">
                                    {questions[index]?.question}
                                </p>

                                <h4>Your Answer</h4>

                                <p className="review-answer">
                                    {userAnswer}
                                </p>

                                {/* Score */}

                                <h4>
                                    Score: {evaluations[index]?.score ?? 0} / 10
                                </h4>

                                {/* Strengths */}

                                <h4>What You Did Well</h4>

                                <ul>
                                    {evaluations[index]?.strengths.map(
                                        (item, strengthIndex) => (
                                            <li key={strengthIndex}>
                                                {item}
                                            </li>
                                        )
                                    )}
                                </ul>

                                {/* Improvements */}

                                <h4>Areas to Improve</h4>

                                <ul>
                                    {evaluations[index]?.improvements.map(
                                        (item, improvementIndex) => (
                                            <li key={improvementIndex}>
                                                {item}
                                            </li>
                                        )
                                    )}
                                </ul>

                                {/* Suggested Answer */}

                                <h4>Suggested Better Answer</h4>

                                <p>
                                    {evaluations[index]?.suggestedAnswer}
                                </p>

                            </div>

                        ))}

                    </div>

                    {/* Finish Interview */}

                    <button
                        onClick={() => {
                            setIsStarted(false);
                            setIsCompleted(false);
                            setQuestions([]);
                            setAnswers([]);
                            setEvaluations([]);
                            setAnswer("");
                            setCurrentQuestion(0);
                            setError("");
                        }}
                    >
                        Finish Interview
                    </button>

                </div>
            )}

        </div>
    );
}

export default MockInterview;
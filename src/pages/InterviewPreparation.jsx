import { useState } from "react";
import { Sparkles, MessageSquare } from "lucide-react";
import { askGemini } from "../services/aiService";
import "./InterviewPreparation.css";

function InterviewPreparation({ resumeText }) {
  const [jobRole, setJobRole] = useState("React Developer");
  const [experience, setExperience] = useState("Fresher");
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate interview questions
  async function handleGenerate() {
    setError("");
    setQuestions([]);

    if (!resumeText) {
      setError("Please upload your resume first.");
      return;
    }

    // Get previously generated questions
    let previousQuestions = [];

    try {
      previousQuestions = JSON.parse(
        localStorage.getItem("careerAIInterviewHistory") || "[]"
      );

      if (!Array.isArray(previousQuestions)) {
        previousQuestions = [];
      }
    } catch {
      previousQuestions = [];
    }

    // Prepare Gemini prompt
    const prompt = `
You are an experienced technical interviewer.

Generate exactly 10 NEW and UNIQUE interview questions.

JOB ROLE: ${jobRole}

EXPERIENCE LEVEL: ${experience}

CANDIDATE RESUME:
${resumeText}

PREVIOUSLY GENERATED QUESTIONS:
${previousQuestions.join("\n")}

IMPORTANT RULES:

1. Generate exactly 10 questions.
2. Do not repeat any previously generated question.
3. Do not rewrite old questions using slightly different words.
4. Explore different technical topics.
5. Include role-specific technical questions.
6. Include practical coding and problem-solving questions.
7. Include real-world scenario-based questions.
8. Include questions about actual projects mentioned in the resume.
9. Include behavioural interview questions.
10. Adjust difficulty to the candidate's experience level.
11. Do not invent candidate skills, projects or experience.
12. Provide a beginner-friendly sample answer.
13. Explain why each question is important.
14. Make every question different from the others.

Return ONLY valid JSON.
Do not use Markdown code fences.

Use exactly this structure:

{
  "questions": [
    {
      "question": "Interview question",
      "sampleAnswer": "Suggested answer",
      "explanation": "Why this question is important"
    }
  ]
}
`;

    try {
      setIsGenerating(true);

      const result = await askGemini(prompt);

      // Remove Markdown code fences if Gemini returns them
      const cleanResult = result
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      const parsedResult = JSON.parse(cleanResult);

      if (
        !Array.isArray(parsedResult.questions) ||
        parsedResult.questions.length === 0
      ) {
        throw new Error("Invalid question response");
      }

      // Normalize questions to identify exact duplicates
      function normalizeQuestion(question) {
        return question
          .toLowerCase()
          .replace(/[^\w\s]/g, "")
          .replace(/\s+/g, " ")
          .trim();
      }

      const previousQuestionSet = new Set(
        previousQuestions.map(normalizeQuestion)
      );

      const currentQuestionSet = new Set();

      // Remove previously generated and duplicate questions
      const freshQuestions = parsedResult.questions.filter((item) => {
        if (
          !item.question ||
          !item.sampleAnswer ||
          !item.explanation
        ) {
          return false;
        }

        const normalized = normalizeQuestion(item.question);

        if (
          previousQuestionSet.has(normalized) ||
          currentQuestionSet.has(normalized)
        ) {
          return false;
        }

        currentQuestionSet.add(normalized);

        return true;
      });

      if (freshQuestions.length === 0) {
        throw new Error(
          "Gemini generated repeated questions. Please try again."
        );
      }

      // Display fresh questions
      setQuestions(freshQuestions);

      localStorage.setItem(
        "careerAICurrentInterviewStats",
        JSON.stringify({
            totalQuestions: freshQuestions.length,
        })
      );

      // Save generated questions in browser storage
      const updatedHistory = [
        ...previousQuestions,
        ...freshQuestions.map((item) => item.question),
      ].slice(-100);

      localStorage.setItem(
        "careerAIInterviewHistory",
        JSON.stringify(updatedHistory)
      );

      //save total number of generated interview questions
      localStorage.setItem(
        "careerAIInterviewStats",
        JSON.stringify({
            totalQuestionGenerated: updatedHistory.length,
            completedAt: new Date().toISOString(),
        })
      );

    } catch (err) {
      console.error("Interview Preparation Error:", err);

      setError(
        err.message ===
          "Gemini generated repeated questions. Please try again."
          ? err.message
          : "Unable to generate interview questions. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="interview-preparation">

      <div className="interview-heading">
        <div className="interview-icon">
          <Sparkles size={24} />
        </div>

        <div>
          <h1>Interview Preparation</h1>
          <p>
            Generate personalized interview questions using your resume.
          </p>
        </div>
      </div>

      <div className="interview-form">

        <div className="form-group">
          <label htmlFor="jobRole">Select Job Role</label>

          <select
            id="jobRole"
            value={jobRole}
            onChange={(event) => setJobRole(event.target.value)}
          >
            <option value="React Developer">React Developer</option>
            <option value="Java Developer">Java Developer</option>
            <option value="Full Stack Developer">
              Full Stack Developer
            </option>
            <option value="Frontend Developer">
              Frontend Developer
            </option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="experience">Experience Level</label>

          <select
            id="experience"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
          >
            <option value="Fresher">Fresher</option>
            <option value="1-2 Years">1-2 Years</option>
            <option value="3-5 Years">3-5 Years</option>
          </select>
        </div>

        <button
          className="generate-button"
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          <Sparkles size={17} />

          {isGenerating
            ? "Generating Questions..."
            : "Generate 10 Questions"}
        </button>

      </div>

      {isGenerating && (
        <p>Please wait while Gemini prepares your questions...</p>
      )}

      {error && (
        <p className="interview-error">{error}</p>
      )}

      {questions.length > 0 && (
        <div className="generate-questions">

          <h2>
            <MessageSquare size={21} />
            Your AI Interview Questions
          </h2>

          {questions.map((item, index) => (
            <div className="question-card" key={index}>

              <span>Question {index + 1}</span>

              <h3>{item.question}</h3>

              <div>
                <h4>Sample Answer</h4>
                <p>{item.sampleAnswer}</p>
              </div>

              <div>
                <h4>Why is this important?</h4>
                <p>{item.explanation}</p>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default InterviewPreparation;
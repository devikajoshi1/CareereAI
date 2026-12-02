import { FileText, Upload, Sparkles } from "lucide-react";
import { useState } from "react";

import ReactMarkdown from "react-markdown";
import { extractResumeText } from "../services/resumeParser";
import { askGemini } from "../services/aiService";

import "./ResumeAnalyzer.css";

function ResumeAnalyzer({ onResumeExtracted }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState("");

    const [extractedText, setExtractedText] = useState("");
    const [isExtracting, setIsExtracting] = useState(false);

    const [analysis, setAnalysis] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisError, setAnalysisError] = useState("");

    // Upload and read resume
    async function handleFileChange(event) {
        const file = event.target.files[0];

        if (!file) return;

        setError("");
        setAnalysis("");
        setAnalysisError("");
        setSelectedFile(null);
        setExtractedText("");

        const allowedTypes = [
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Please upload a PDF or DOCX file.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("File size must be less than 5 MB.");
            event.target.value = "";
            return;
        }

        setIsExtracting(true);

        try {
            const text = await extractResumeText(file);

            if (!text.trim()) {
                setError("No readable text found in this resume.");
                event.target.value = "";
                return;
            }

            setExtractedText(text);
            setSelectedFile(file);

            onResumeExtracted(text);

        } catch (error) {
            setError("Unable to read this resume. Please try another file.");
            console.error(error);

        } finally {
            setIsExtracting(false);
        }
    }

    // Send resume text to Gemini
    async function handleAnalyzeResume() {
        if (!extractedText.trim()) {
            setAnalysisError("Please upload your resume first.");
            return;
        }

        setIsAnalyzing(true);
        setAnalysis("");
        setAnalysisError("");

        const prompt = `
You are an experienced professional resume reviewer.

Analyze the following resume and provide constructive,
honest and beginner-friendly feedback.

Organize your response using these headings:

1. Overall Resume Review
2. Resume Strengths
3. Weaknesses and Improvements
4. Technical Skills Found
5. Missing or Recommended Skills
6. Projects and Experience Feedback
7. Formatting and Content Suggestions
8. Final Recommendations

IMPORTANT FORMATTING RULES:

1. Do not treat unnecessary spaces inside words as spelling mistakes.
2. PDF extraction may split words incorrectly, such as "fl ow" instead of "flow" or "fi ltering" instead of "filtering".
3. Ignore these extraction artifacts when reviewing spelling and grammar.
4. Do not report formatting problems unless they are clearly present in the original resume.
5. Use clean, professional formatting in your response.
6. Avoid inserting unnecessary spaces inside words.
7. Use proper headings, bullet points and paragraph spacing.
8. Never invent resume details, skills, achievements or links.

Resume:

${extractedText}
`;

        try {
            const result = await askGemini(prompt);
            setAnalysis(result);

            localStorage.setItem(
                "careerAIResumeAnalysis",
                JSON.stringify({
                    completed:true,
                    completedAt: new Date().toISOString(),
                })
            );

        } catch (error) {
            console.error(error);

            setAnalysisError(
                "Unable to analyze your resume. Please try again."
            );

        } finally {
            setIsAnalyzing(false);
        }
    }

    // Remove uploaded resume
    function handleRemoveFile() {
        setSelectedFile(null);
        setExtractedText("");
        setAnalysis("");
        setError("");
        setAnalysisError("");

        onResumeExtracted("");
    }

    return (
        <div className="resume-analyzer">

            <h1>AI Resume Analyzer</h1>

            <p>
                Upload your resume and get AI-powered suggestions
                to improve it.
            </p>

            <div className="upload-card">

                <div className="upload-icon">
                    <Upload size={30} />
                </div>

                <h2>Upload Your Resume</h2>

                <p>
                    Select your resume in PDF or DOCX format.
                </p>

                <label className="upload-button">
                    Choose File

                    <input
                        type="file"
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                    />
                </label>

                {selectedFile && (
                    <div className="selected-file">

                        <FileText size={20} />

                        <div className="file-details">
                            <h4>{selectedFile.name}</h4>

                            <p>
                                {(selectedFile.size / 1024).toFixed(2)} KB
                            </p>
                        </div>

                        <button
                            className="remove-file"
                            onClick={handleRemoveFile}
                        >
                            Remove
                        </button>

                    </div>
                )}

                {isExtracting && (
                    <p className="extracting-message">
                        Reading your resume...
                    </p>
                )}

                {error && (
                    <p className="upload-error">
                        {error}
                    </p>
                )}

                {extractedText && (
                    <>
                        <div className="extracted-text-card">

                            <h3>Extracted Resume Text</h3>

                            <pre>{extractedText}</pre>

                        </div>

                        <button
                            className="analyze-button"
                            onClick={handleAnalyzeResume}
                            disabled={isAnalyzing}
                        >
                            <Sparkles size={18} />

                            {isAnalyzing
                                ? "Analyzing Resume..."
                                : "Analyze My Resume"
                            }
                        </button>
                    </>
                )}

                {analysisError && (
                    <p className="upload-error">
                        {analysisError}
                    </p>
                )}

                {isAnalyzing && (
                    <p className="extracting-message">
                        Gemini is reviewing your resume.
                        Please wait...
                    </p>
                )}

                {analysis && (
                    <div className="ai-analysis-card">

                        <h2>
                            <Sparkles size={22} />
                            AI Resume Analysis
                        </h2>
                        <div className="analysis-content">
                            <ReactMarkdown>
                                {analysis}
                            </ReactMarkdown>
                        </div>

                    </div>
                )}

            </div>

        </div>
    );
}

export default ResumeAnalyzer;
import { FileText, Upload } from "lucide-react";
import { useState } from "react";
import { extractResumeText } from "../services/resumeParser";
import "./ResumeAnalyzer.css";

function ResumeAnalyzer({onResumeExtracted}) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState('');

    const [extractedText, setExtractedText] = useState('');
    const [isExtracting, setIsExtracting] = useState(false);

    async function handleFileChange(event) {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        setError('');
        setSelectedFile(null);

        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];

        if(!allowedTypes.includes(file.type)){
            setError("Please upload a PDF or DOCX file.");
            event.target.value ='';
            return;
        }

        if(file.size > 5 * 1024 * 1024){
            setError("File size must be less than 5 MB.");
            event.target.value = '';
            return;
        }
        setIsExtracting(true);  //reading started 
        setExtractedText('');

        try {
            const text = await extractResumeText(file);

            if(!text.trim()){
                setError("No readable text found. Please upload a text-based PDF or DOCX.");
                event.target.value = "";
                return;
            }

            setExtractedText(text);
            setSelectedFile(file);

            onResumeExtracted(text);

        } catch (error) {
            setError("Unable to read this resume. Please try another file.");

            console.error(error);
        }finally{
            setIsExtracting(false);
        }
    }



    return (
        <div className="resume-analyzer">
            <h1>AI Resume Analyzer</h1>

            <p>
                Upload your resume and get AI-powered suggestion to improve it.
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
                        accept=".pdf,.docx,"
                        onChange={handleFileChange}
                    />
                </label>
                {selectedFile && (
                        <div className="selected-file">
                            <FileText size={20} />
                            <div className="file-details">
                                <h4>{selectedFile.name}</h4>

                                <p>{(selectedFile.size / 1024).toFixed(2)} KB </p>
                            </div>
                            <button 
                                className="remove-file" 
                                onClick={()=>{
                                    setSelectedFile(null);
                                    setExtractedText('');
                                    setError('');
                                }}>
                                Remove
                            </button>
                        </div>
                )}
                {isExtracting &&(
                    <p className="extracting-message">
                        Reading your resume...
                    </p>
                )}

                {extractedText &&(
                    <div className="extracted-text-card">
                        <h3>Extracted Resume Text</h3>

                        <pre>{extractedText}</pre>
                    </div>
                )}

                {error && (
                        <p className="upload-error">
                            {error}
                        </p>
                )}

            </div>

        </div>
    )
}

export default ResumeAnalyzer;
import { useState } from 'react';

import {
  Mic,
  Play,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

import './MockInterview.css';

// Interview questions
const questionBank = {
  'React Developer': [
    'What is React.js?',
    'What are components in React?',
    'What is the difference between props and state?',
    'What is the useState hook?',
    'What is the useEffect hook?',
  ],

  'Java Developer': [
    'What is Java?',
    'Explain JDK, JRE and JVM.',
    'What are the four OOP concepts?',
    'What is exception handling?',
    'What is Spring Boot?',
  ],

  'Frontend Developer': [
    'What is HTML?',
    'What is CSS Flexbox?',
    'What is JavaScript?',
    'What is DOM manipulation?',
    'What is responsive web design?',
  ],

  'Full Stack Developer': [
    'What is frontend and backend development?',
    'What is REST API?',
    'What is React?',
    'What is SQL?',
    'How does frontend communicate with backend?',
  ],
};

function MockInterview() {

  const [jobRole, setJobRole] = useState('React Developer');

  const [isStarted, setIsStarted] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answer, setAnswer] = useState('');

  const [answers, setAnswers] = useState([]);

  const [isCompleted, setIsCompleted] = useState(false);


  // Start interview
  function handleStartInterview() {
    setCurrentQuestion(0);
    setAnswer('');
    setAnswers([]);
    setIsCompleted(false);
    setIsStarted(true);
  }


  // Submit answer
  function handleSubmitAnswer() {

    if (!answer.trim()) {
      return;
    }

    const updatedAnswers = [
      ...answers,
      answer,
    ];

    setAnswers(updatedAnswers);
    setAnswer('');

    if (
      currentQuestion ===
      questionBank[jobRole].length - 1
    ) {
      setIsCompleted(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }


  return (
    <div className="mock-interview">

      <div className="mock-interview-heading">
        <h1>AI Mock Interview</h1>

        <p>
          Practice interviews and improve your confidence.
        </p>
      </div>


      {/* Start Interview Section */}

      {!isStarted && (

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

          <button onClick={handleStartInterview}>
            <Play size={17} />
            Start Interview
          </button>

        </div>

      )}


      {/* Interview Questions */}

      {isStarted && !isCompleted && (

        <div className="mock-interview-card">

          <div className="interview-progress">
            Question {currentQuestion + 1} of{' '}
            {questionBank[jobRole].length}
          </div>

          <h2>
            <MessageSquare size={21} />
            Interview Question
          </h2>

          <div className="interview-question">
            {questionBank[jobRole][currentQuestion]}
          </div>

          <label>Your Answer</label>

          <textarea
            placeholder="Type your answer here..."
            value={answer}
            onChange={(event) =>
              setAnswer(event.target.value)
            }
          />

          <button
            onClick={handleSubmitAnswer}
            disabled={!answer.trim()}
          >
            Submit Answer
          </button>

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
      Great job! You answered all {answers.length} interview questions.
    </p>

    <div className="answer-review">
      <h3>Your Answer Review</h3>

      {answers.map((userAnswer, index) => (
        <div className="answer-review-card" key={index}>
          <h4>Question {index + 1}</h4>

          <p className="review-question">
            {questionBank[jobRole][index]}
          </p>

          <h4>Your Answer</h4>

          <p className="review-answer">
            {userAnswer}
          </p>
        </div>
      ))}
    </div>

    <button
      onClick={() => {
        setIsStarted(false);
        setIsCompleted(false);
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
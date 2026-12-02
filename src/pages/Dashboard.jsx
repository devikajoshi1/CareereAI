import {
    ArrowUpRight,
    BookOpen,
    BriefcaseBusiness,
    CheckCircle,
    Clock,
    FileText,
    Sparkles,
    Target,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./Dashboard.css";
function Dashboard() {

    const location = useLocation();

    const savedData = localStorage.getItem(
        "careerAIResumeAnalysis"
    );

    const savedSkillsData = localStorage.getItem(
        "careerAISkillsAnalysis"
    );

    const skillsData = savedSkillsData ? JSON.parse(savedSkillsData) : null;

    const savedInterviewData = localStorage.getItem(
        "careerAIInterviewStats"
    );

    const interviewData = savedInterviewData ? JSON.parse(savedInterviewData) : null;

    const savedMockData = localStorage.getItem(
        "careerAIMockInterviewStats"
    );

    const mockData = savedMockData
        ? JSON.parse(savedMockData)
        : null;

    const resumeAnalysisCompleted = savedData
        ? JSON.parse(savedData).completed
        : false;

    // Calculate completed career activities
    const completedActivities = [
        resumeAnalysisCompleted,
        Boolean(skillsData),
        Boolean(
            interviewData &&
            interviewData.totalQuestionGenerated > 0
        ),
        Boolean(
            mockData &&
            mockData.completedInterviews > 0
        ),
    ].filter(Boolean).length;

    // Calculate career progress percentage
    const careerProgress = Math.round(
        (completedActivities / 4) * 100
    );

    // Prepare recent activities
    const recentActivities = [];

    if (resumeAnalysisCompleted) {
        recentActivities.push({
            title: "Resume Analysis",
            description: "Your resume analysis was completed.",
            date: JSON.parse(savedData).completedAt,
        });
    }

    if (skillsData) {
        recentActivities.push({
            title: "Skills Detection",
            description: `${skillsData.totalSkills} skills identified.`,
            date: skillsData.completedAt,
        });
    }

    if (interviewData) {
        recentActivities.push({
            title: "Interview Preparation",
            description: `${interviewData.totalQuestionGenerated} questions generated.`,
            date: interviewData.completedAt,
        });
    }

    if (mockData && mockData.completedInterviews > 0) {
        recentActivities.push({
            title: "Mock Interview",
            description: `Latest interview score: ${mockData.latestScore}/10.`,
            date: mockData.completedAt,
        });
    }

    // Show newest activities first
    recentActivities.sort(
        (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
    );

    const stats = [
        {
            title: 'Resume Analysis',
            value: resumeAnalysisCompleted ? 'Completed' : 'Not Started',
            description: resumeAnalysisCompleted
                ? 'Your resume has been analyzed by AI.'
                : 'Upload your resume to get started.',
            icon: FileText,
            color: 'purple'
        },
        {
            title: 'Skills Identified',
            value: skillsData
                ? skillsData.totalSkills
                : 'Not Started',
            description: skillsData
                ? `${skillsData.technicalSkillsCount} technical and ${skillsData.softSkillsCount} soft skills`
                : 'Analyze your resume to discover your skills.',
            icon: Target,
            color: 'green'
        },
        {
            title: 'Total Questions Generated',
            value: interviewData
                ? interviewData.totalQuestionGenerated
                : 'Not Started',
            description: interviewData
                ? 'AI interview questions generated.'
                : 'Generate questions to start preparing.',
            icon: BookOpen,
            color: 'orange',
        },
        {
            title: 'Mock Interviews Completed',
            value: mockData
                ? mockData.completedInterviews
                : 'Not Started',
            description: mockData
                ? `Latest score: ${mockData.latestScore}/10 | Average: ${mockData.averageScore}/10`
                : 'Complete your first AI mock interview.',
            icon: BookOpen,
            color: 'orange',
        },

    ];

    const tools = [
        {
            title: 'Resume Analyzer',
            description: 'Analyze your resume and improve it with AI.',
            icon: FileText,
            path: '/resume-analyzer',
        },
        {
            title: 'Job Matcher',
            description: 'Check how well your resume matches a job.',
            icon: Target,
            path: '/job-matcher',
        },
        {
            title: 'Interview Preparation',
            description: 'Generate questions for your target role.',
            icon: BookOpen,
            path: '/interview-preparation',
        },
        {
            title: 'Career Suggestions',
            description: 'Discover career paths and opportunities.',
            icon: BriefcaseBusiness,
            path: '/career-suggestions',
        },
    ];

    return (
        <div className="dashboard">
            <section className="dashboard-welcome">
                <div>
                    <h1>Welcome back, Devika! 👋</h1>
                    <p>
                        Ready to take the next step towards your dream career?
                    </p>
                </div>

                <div className="welcome-icon">
                    <Sparkles size={30} />
                </div>

            </section>


            {/* Statistics Section */}
            <section className="starts-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={stat.title}>
                            <div className={`stat-icon ${stat.color}`}>
                                <Icon size={22} />
                            </div>
                            <p>{stat.title}</p>
                            <h2>{stat.value}</h2>
                            <span>{stat.description}</span>
                        </div>
                    );
                })}

            </section>

            {/* Career Progress */}
            <section className="progress-section">

                <div className="section-heading">
                    <h2>Your Career progress</h2>
                    <span>{careerProgress}% completed</span>
                </div>

                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${careerProgress}%` }}></div>
                </div>

                <p>You're making progress! Keep learning and practicing.</p>
            </section>


            {/* Career Tools */}
            <section className="tools-section">

                <div className="section-heading">
                    <div>
                        <h2>Explore career Tools</h2>
                        <p>Everything you need to prepare for your dream job.</p>
                    </div>
                </div>

                <div className="tools-grid">
                    {tools.map((tool) => {
                        const Icon = tool.icon;

                        return (
                            <div className="tool-card" key={tool.title}>
                                <div className="tool-icon">
                                    <Icon size={23} />
                                </div>

                                <h3>{tool.title}</h3>
                                <p>{tool.description}</p>

                                <Link to={tool.path} className="tool-button">
                                    Get Started <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Recent Activity */}
            <section className="activity-section">
                <h2>Recent Activity</h2>

                {recentActivities.length > 0 ? (
                    recentActivities.map((activity, index) => (
                        <div className="activity-item" key={index}>
                            <div className="activity-icon">
                                <CheckCircle size={20} />
                            </div>

                            <div>
                                <h4>{activity.title}</h4>
                                <p>{activity.description}</p>
                            </div>

                            <span>
                                <Clock size={14} />
                                {activity.date
                                    ? new Date(activity.date).toLocaleDateString()
                                    : "Completed"}
                            </span>
                        </div>
                    ))
                ) : (
                    <p>No activities yet. Start exploring CareerAI!</p>
                )}
            </section>
        </div>
    );
}

export default Dashboard;
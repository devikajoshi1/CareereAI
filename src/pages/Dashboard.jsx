import{
    FileText,
    Target,
    BookOpen,
    BriefcaseBusiness,
    ArrowUpRight,
    Sparkles,
    Clock,
    CheckCircle,

} from "lucide-react";
import "./Dashboard.css";

function Dashboard(){

    const stats=[
        {
            title:'Resume Score',
            value:'85/100',
            description: 'Your resume is looking good',
            icon: FileText,
            color:'purple'
        },
        {
            title:'Skills Learned',
            value:12/20,
            description:'Keep improving your skills',
            icon:Target,
            color:'green'
        },
        {
            title:'Interviews Practiced',
            value:'08',
            description:'Practice makes you confident',
            icon:BookOpen,
            color:'orange',

        },

    ];

    const tools = [
        {
            title: 'resume Analyzer',
            description:'Analyze your resume and improve it with AI.',
            icon:FileText,
        },
        {
            title:'Job Matcher',
            description:'Check how well your resume matches a job.',
            icon:Target,
        },
        {
            title:'Interview Preparation',
            description:'Generate questions for your target role,',
            icon:BookOpen,
        },
        {
            title:'Career Suggestions',
            description:'Discover career paths and opportunities.',
            icon:BriefcaseBusiness,
        },
    ];

    return(
        <div className="dashboard">
            <section className="dashboard-welcome">
                <div>
                    <h1>Welcome back, Devika! 👋</h1>
                    <p>
                        Ready to take the next step towards your dream career?
                    </p>
                </div>

                <div className="welcome-icon">
                    <Sparkles size={30}/>
                </div>

            </section>


            {/* Statistics Section */}
            <section className="starts-grid">
                {stats.map((stat)=>{
                    const Icon = stat.icon;

                    return(
                        <div className="stat-card" key={stat.title}>
                            <div className={`stat-icon ${stat.color}`}>
                                <Icon size={22}/>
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
                    <span>60% completed</span>
                </div>

                <div className="progress-bar">
                    <div className="progress-fill"></div>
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
                    {tools.map((tool)=>{
                        const Icon = tool.icon;

                        return(
                            <div className="tool-card" key={tool.title}>
                                <div className="tool-icon">
                                    <Icon size={23}/>
                                </div>

                                <h3>{tool.title}</h3>
                                <p>{tool.description}</p>

                                <button className="tool-button">
                                    Get Started <ArrowUpRight size={16}/>
                                </button>
                            </div>
                        );
                    })}
                </div>
            </section>


            {/* Recent Activity */}
            <section className="activity-section">
                <h2>Recent Activity</h2>

                <div className="activity-item">
                    <div className="activity-icon">
                        <CheckCircle size={20}/>
                    </div>

                    <div>
                        <h4>Resume Analysis</h4>
                        <p>Your resume analysis was completed.</p>
                    </div>

                    <span><Clock size={14}/>Today</span>    

                </div>
            </section>
        </div>
    );
}

export default Dashboard;
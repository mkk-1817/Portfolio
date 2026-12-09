import { Container } from "./styles";
import ScrollAnimation from "../Reveal";

export function Experience() {
    const experiences = [
        {
            role: "Trainee Software Engineer",
            company: "Merit Data and Technology",
            date: "Jan 2026 - Present",
            location: "Chennai, India",
            points: [
                "Developing scalable, data-driven web applications and modern enterprise software systems.",
                "Collaborating with cross-functional teams to engineer maintainable full-stack features and API integrations."
            ],
            skills: ["Full Stack", "Data Engineering", "Web Apps"]
        },
        {
            role: "Project Management Intern",
            company: "Prediscan MedTech (Remote)",
            date: "Dec 2025 - May 2026",
            location: "Chennai, India",
            points: [
                "Coordinated a cross-functional team of 5+ members, ensuring timely milestone delivery across 3 concurrent MedTech projects.",
                "Streamlined agile sprint workflows, sprint planning, and client stakeholder demos."
            ],
            skills: ["Agile Management", "Sprint Planning", "Cross-functional Leadership"]
        },
        {
            role: "Full-Stack Developer & Data Scientist Intern",
            company: "Prediscan MedTech (Remote)",
            date: "Dec 2024 - Nov 2025",
            location: "Chennai, India",
            points: [
                "Created interactive prototype dashboards using Streamlit, reducing demo preparation time by 40% and facilitating 15+ client presentations.",
                "Optimized public-facing website with React and Vite, improving Lighthouse performance score by 25 points and reducing load time by 1.5s."
            ],
            skills: ["React", "Vite", "Streamlit", "Python", "Lighthouse Optimization"]
        },
        {
            role: "Product Engineer Intern",
            company: "Smartail Pvt Ltd",
            date: "Jul 2024 - Dec 2024",
            location: "Chennai, India",
            points: [
                "Refactored 1000+ lines of legacy Java code, improving code maintainability and reducing technical debt by 30%.",
                "Optimized RESTful APIs, reducing response times by up to 35%, significantly improving the performance of the Deepgrade Status Tracker."
            ],
            skills: ["Java", "RESTful APIs", "Performance Tuning", "Technical Debt Reduction"]
        }
    ];

    return (
        <Container id="experience">
            {/* @ts-ignore */}
            <ScrollAnimation animateIn="fadeInUp">
                <h2>Experience</h2>
            </ScrollAnimation>
            <div className="experience-timeline">
                {experiences.map((exp, index) => (
                    /* @ts-ignore */
                    <ScrollAnimation
                        animateIn={index % 2 === 0 ? "fadeInLeft" : "fadeInRight"}
                        key={index}
                        className={`experience-item ${index % 2 === 0 ? 'left' : 'right'}`}
                    >
                        <div className="content">
                            <h3>{exp.role}</h3>
                            <h4>{exp.company}</h4>
                            <p className="date">{exp.date}</p>
                            <p className="location">{exp.location}</p>
                            <ul className="bullets">
                                {exp.points.map((pt, pIdx) => (
                                    <li key={pIdx}>{pt}</li>
                                ))}
                            </ul>
                            <div className="tech-tags">
                                {exp.skills.map((skill, sIdx) => (
                                    <span key={sIdx}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </Container>
    );
}

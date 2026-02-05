"use client";

export default function SkillsSection() {
    const skillCategories = [
        {
            category: "Languages",
            skills: ["JavaScript", "TypeScript", "Python", "C++", "C", "SQL"]
        },
        {
            category: "Frontend",
            skills: ["React.js", "Next.js", "HTML5", "CSS3", "TailwindCSS", "UI/UX"]
        },
        {
            category: "Backend",
            skills: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", ".NET Framework", "Microservices"]
        },
        {
            category: "Databases",
            skills: ["MongoDB", "Supabase", "PostgreSQL", "Vector Databases", "Redis"]
        },
        {
            category: "Cloud & DevOps",
            skills: ["AWS (EC2, S3)", "Docker", "CI/CD", "Git", "GitHub"]
        },
        {
            category: "Tools",
            skills: ["Postman", "Figma", "VS Code", "JWT Authentication", "Agile/Scrum"]
        }
    ];

    return (
        <section id="skills" className="section-container">
            <div className="glass-panel">
                <h2 className="section-title">Skills & Technologies</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category">
                            <h3 className="category-title">{category.category}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, i) => (
                                    <div key={i} className="skill-item">
                                        <span className="skill-dot"></span>
                                        <span>{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

export default function SkillsSection() {
    const skillCategories = [
        {
            category: "Frontend",
            skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript"]
        },
        {
            category: "Backend",
            skills: ["Node.js", "Express", "Python", "REST APIs", "GraphQL", "WebSockets"]
        },
        {
            category: "Database",
            skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Redis"]
        },
        {
            category: "Tools & Others",
            skills: ["Git", "Docker", "AWS", "Vercel", "Figma", "Postman"]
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

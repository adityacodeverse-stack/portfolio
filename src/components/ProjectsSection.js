"use client";

export default function ProjectsSection() {
    const projects = [
        {
            title: "E-Commerce Platform",
            description: "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Built with modern React patterns and scalable architecture.",
            tech: ["Next.js", "Node.js", "MongoDB", "Stripe"],
            github: "https://github.com/adityasanwal",
            demo: "https://example.com",
            image: "🛍️",
            featured: true
        },
        {
            title: "Task Management App",
            description: "Collaborative task management system with real-time updates, team collaboration features, and intuitive drag-and-drop interface.",
            tech: ["React", "Firebase", "Tailwind"],
            github: "https://github.com/adityasanwal",
            demo: "https://example.com",
            image: "✅",
            featured: true
        },
        {
            title: "AI Portfolio Assistant",
            description: "Interactive portfolio with AI-powered chat using Google Gemini, fluid WebGL animations, and glassmorphism design.",
            tech: ["Next.js", "Gemini AI", "WebGL"],
            github: "https://github.com/adityasanwal",
            demo: "#",
            image: "🎨",
            featured: true
        },
        {
            title: "Weather Dashboard",
            description: "Real-time weather application with location-based forecasts, interactive maps, and detailed analytics.",
            tech: ["React", "OpenWeather API", "Chart.js"],
            github: "https://github.com/adityasanwal",
            demo: "https://example.com",
            image: "🌤️",
            featured: false
        },
        {
            title: "Social Media Analytics",
            description: "Analytics dashboard for tracking social media metrics with beautiful visualizations and export capabilities.",
            tech: ["Vue.js", "D3.js", "Express"],
            github: "https://github.com/adityasanwal",
            demo: "https://example.com",
            image: "📊",
            featured: false
        },
        {
            title: "Blog Platform",
            description: "Modern blogging platform with markdown support, SEO optimization, and content management system.",
            tech: ["Next.js", "MDX", "Prisma"],
            github: "https://github.com/adityasanwal",
            demo: "https://example.com",
            image: "📝",
            featured: false
        }
    ];

    const openLink = (url) => {
        if (url && url !== "#") {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <section id="projects" className="section-container">
            <div className="glass-panel">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                    A collection of my recent work. Click on any project to view the live demo or source code.
                </p>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card ${project.featured ? 'featured' : ''}`}
                        >
                            <div className="project-header">
                                <div className="project-icon">{project.image}</div>
                                {project.featured && <span className="featured-badge">⭐ Featured</span>}
                            </div>

                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>

                            <div className="tech-tags">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>

                            <div className="project-links">
                                <button
                                    onClick={() => openLink(project.github)}
                                    className="project-link-btn github-btn"
                                    title="View on GitHub"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                    Code
                                </button>

                                <button
                                    onClick={() => openLink(project.demo)}
                                    className="project-link-btn demo-btn"
                                    title="View Live Demo"
                                    disabled={project.demo === "#"}
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <line x1="10" y1="14" x2="21" y2="3"></line>
                                    </svg>
                                    Live Demo
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

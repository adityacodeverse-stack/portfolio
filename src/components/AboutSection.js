"use client";

export default function AboutSection() {
    return (
        <section id="me" className="section-container">
            <div className="glass-panel">
                <h2 className="section-title">About Me</h2>
                <div className="section-content">
                    <p className="text-lg mb-4">
                        Hi! I'm <strong>Aditya Sanwal</strong>, a passionate Full Stack Developer
                        with expertise in building modern, scalable web applications.
                    </p>
                    <p className="text-base mb-4">
                        I love creating beautiful user interfaces with React and Next.js,
                        while building robust backends with Node.js and databases like PostgreSQL and MongoDB.
                    </p>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">3+</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">20+</div>
                            <div className="stat-label">Projects Completed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">10+</div>
                            <div className="stat-label">Technologies</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

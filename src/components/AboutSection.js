"use client";

export default function AboutSection() {
    return (
        <section id="me" className="section-container">
            <div className="glass-panel">
                <h2 className="section-title">About Me</h2>
                <div className="section-content">
                    <p className="text-lg mb-4">
                        Hi! I'm <strong>Aditya Sanwal</strong>, a Full-Stack Developer experienced in building scalable applications using
                        <strong> React.js, Node.js, Express.js, FastAPI, TypeScript,</strong> and <strong>AWS</strong>.
                    </p>
                    <p className="text-base mb-4">
                        I specialize in RESTful API development, microservices architecture, and cloud deployment (EC2, S3).
                        Proficient in designing robust database schemas with MongoDB and Supabase, and optimizing application performance
                        for seamless user experiences.
                    </p>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">2+</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">10+</div>
                            <div className="stat-label">Projects Completed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">20+</div>
                            <div className="stat-label">Technologies</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

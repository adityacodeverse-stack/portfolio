"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import FluidBackground from "../components/FluidBackground";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import ContactSection from "../components/ContactSection";
import "./portfolio.css";
import "./sections.css";
import "./chat-styles.css";

export default function Home() {
  const [theme, setTheme] = useState(null);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatMode, setChatMode] = useState(false);

  useEffect(() => {
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem("theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;

    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleChat = async (e) => {
    if (e && e.key !== "Enter" && e.type !== "click") return;
    if (!query.trim()) return;

    const userMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setChatMode(true);
    setQuery("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();

      const aiMessage = {
        role: 'ai',
        content: data.error ? "Error: " + data.error : data.text
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I couldn't connect to the AI." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Rich Content Templates
  const PROJECTS_HTML = `
    <div class="chat-projects-container">
      <div class="chat-project-card" style="background: url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600') center/cover no-repeat;" onclick="window.open('https://knowva-ai.vercel.app/', '_blank')">
        <div class="chat-project-content">
          <span class="chat-project-tag">AI/ML</span>
          <h3 class="chat-project-title">Knowva AI (RAG)</h3>
        </div>
      </div>
      <div class="chat-project-card" style="background: url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600') center/cover no-repeat;" onclick="window.open('https://www.apsaradiamond.com', '_blank')">
        <div class="chat-project-content">
          <span class="chat-project-tag">Freelance</span>
          <h3 class="chat-project-title">Apsara Diamond</h3>
        </div>
      </div>
      <div class="chat-project-card" style="background: url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600') center/cover no-repeat;" onclick="window.open('https://www.faplon.com', '_blank')">
        <div class="chat-project-content">
          <span class="chat-project-tag">Freelance</span>
          <h3 class="chat-project-title">Faplon</h3>
        </div>
      </div>
    </div>
    <div style="margin-top: 1rem; color: var(--secondary);">
      You can check out all my projects above! I'm currently working on exciting things in full-stack dev and robotics.<br/>
      Is there a specific project you'd like to know more about? 😊
    </div>
  `;

  const CONTACT_HTML = `
    <div class="chat-contact-card">
      <div class="contact-header">
        <h3 class="contact-title">Contact Information</h3>
        <span class="contact-handle">@adityasanwal</span>
      </div>
      
      <a href="mailto:${process.env.NEXT_PUBLIC_EMAIL}" class="contact-row">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
        <span class="contact-info-text">${process.env.NEXT_PUBLIC_EMAIL}</span>
      </a>
      
      <a href="tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER}" class="contact-row">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
        <span class="contact-info-text">${process.env.NEXT_PUBLIC_PHONE_NUMBER}</span>
      </a>

      <div class="contact-footer">
        <a href="https://www.linkedin.com/in/aditya-sanwal-83b65331a/" target="_blank" class="contact-footer-link">LinkedIn</a>
        <a href="https://github.com/Aditya-edith" target="_blank" class="contact-footer-link">GitHub</a>
      </div>
    </div>
    <div style="margin-top: 1rem; color: var(--secondary);">
      Feel free to reach out via email or phone! I'm always happy to connect. 😊
    </div>
  `;

  const handleNavClick = async (action, label) => {
    // 1. Activate Chat Mode
    setChatMode(true);

    // 2. Simulate User Message
    let userText = "";
    if (action === "me") userText = "Who are you? I want to know more about you.";
    if (action === "projects") userText = "Show me your projects.";
    if (action === "skills") userText = "What are your skills? Give me a list of your soft and hard skills.";
    if (action === "contact") userText = "How can I contact you?";
    if (action === "resume") userText = "Can I see your resume?";

    // Check if message is already the last one (prevent dupes)
    // const lastMsg = messages[messages.length - 1];
    // if (lastMsg && lastMsg.role === 'user' && lastMsg.content === userText) return;

    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setIsLoading(true);

    // 3. Simulate AI Response (with delay for realism)
    setTimeout(() => {
      let aiContent = "";

      if (action === "me") {
        aiContent = `Hey! I'm <strong>Aditya Sanwal</strong>, a Full-Stack Developer based in India. 
        <br/><br/>I specialize in building scalable applications using <strong>React.js, Node.js, Express.js, FastAPI, TypeScript, and AWS</strong>.
        <br/><br/>I have experience working with startups like <strong>Bilwg Services, Astroverse</strong>, and <strong>Shipotle Tech</strong>, as well as freelance projects.
        <br/>I love solving complex problems and creating performance-optimized applications.`;
      }
      else if (action === "projects") {
        aiContent = PROJECTS_HTML;
      }
      else if (action === "skills") {
        aiContent = `Here are my technical skills:<br/><br/>
        <strong>Languages:</strong> JavaScript, TypeScript, Python, C++, C, SQL<br/>
        <strong>Frontend:</strong> React.js, Next.js, HTML5, CSS3, TailwindCSS, Responsive Design<br/>
        <strong>Backend:</strong> Node.js, Express.js, FastAPI, RESTful APIs, Microservices, .NET<br/>
        <strong>Databases:</strong> MongoDB, Supabase, PostgreSQL, Vector DBs<br/>
        <strong>Cloud/Ops:</strong> AWS (EC2, S3), Docker, CI/CD, Git`;
      }
      else if (action === "contact") {
        aiContent = CONTACT_HTML;
      }
      else if (action === "resume") {
        aiContent = `You can view or download my resume from the button below.<br/><br/>
         <a href="https://drive.google.com/file/d/1sQPckwQ938rHCx4xo4FDT5PrNBIUfL9B/view?usp=sharing" target="_blank" style="padding: 0.5rem 1rem; background: var(--primary); color: white; border-radius: 8px; text-decoration: none;">View Resume</a>`;
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiContent }]);
      setIsLoading(false);
    }, 800);
  };

  const cards = [
    {
      label: "Me",
      action: "me",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      label: "Projects",
      action: "projects",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      label: "Skills",
      action: "skills",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      label: "Contact",
      action: "contact",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="16" y1="11" x2="22" y2="11" />
        </svg>
      ),
    },
    {
      label: "Resume",
      action: "resume",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
  ];

  // Typewriter Effect Logic
  const titles = ["Full Stack Developer", "Freelancer"];
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setDisplayedText(isDeleting
        ? fullText.substring(0, displayedText.length - 1)
        : fullText.substring(0, displayedText.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && displayedText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000); // Pause at end
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, loopNum, typingSpeed]);

  return (
    <>
      <style jsx global>{`
        html,
        body {
          background: transparent !important;
        }
        .blinking-cursor {
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
      <FluidBackground theme={theme} />
      <main className={`container ${chatMode ? 'chat-mode' : ''}`}>
        <div className="themeToggleContainer">
          <button onClick={toggleTheme} className="themeToggleButton" aria-label="Toggle Theme">
            {theme === "dark" ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>

        <div className={`hero ${chatMode ? 'hidden' : ''}`}>
          <p className="greeting">Hey , I am Aditya Sanwal</p>
          <h1 className="title">
            {displayedText}<span className="blinking-cursor">|</span>
          </h1>
        </div>

        <div className={`profileImageContainer ${chatMode ? 'minimized' : ''}`}>
          <Image
            src="/profile.png"
            alt="Aditya Sanwal"
            width={280}
            height={280}
            className="profileImage"
            priority
          />
        </div>

        {chatMode && (
          <div className="chat-history">
            <div className="chat-intro">
              <p>Hey there! How's it going? What brings you here today?</p>
            </div>
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.role}`}>
                <div className="message-content" dangerouslySetInnerHTML={{ __html: msg.content }} />
              </div>
            ))}
            {isLoading && (
              <div className="message ai">
                <div className="message-content typing">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className={`bottom-controls ${chatMode ? 'fixed-bottom' : ''}`}>
          <div className="navigationGrid">
            {cards.map((card, index) => (
              <div
                key={index}
                className="navCard"
                onClick={() => handleNavClick(card.action, card.label)}
              >
                <div className="iconWrapper">{card.icon}</div>
                <span className="cardLabel">{card.label}</span>
              </div>
            ))}
          </div>

          <div className="inputWrapper">
            <input
              type="text"
              placeholder="Ask me anything..."
              className="chatInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleChat}
              disabled={isLoading}
            />
            <button className="sendButton" onClick={handleChat} disabled={isLoading}>
              {isLoading ? (
                <div className="loader"></div>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              )}
            </button>
          </div>

          <div className="watermark">adityasanwal</div>
        </div>

        <div className={`main-sections ${chatMode ? 'hidden' : ''}`}>
          {/* <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection /> */}
        </div>
      </main>

      {/* Sections component rendered below */}

      <a
        href="https://drive.google.com/file/d/1sQPckwQ938rHCx4xo4FDT5PrNBIUfL9B/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="knowTheCodeBtn"
        aria-label="Know the Code"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
        <span className="btnText">Know the Coder</span>
      </a>

    </>
  );
}

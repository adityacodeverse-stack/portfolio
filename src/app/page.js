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

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cards = [
    {
      label: "Me",
      sectionId: "me",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      label: "Projects",
      sectionId: "projects",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      label: "Skills",
      sectionId: "skills",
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
      sectionId: "contact",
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
      sectionId: "resume",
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

  return (
    <>
      <style jsx global>{`
        html,
        body {
          background: transparent !important;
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
          <h1 className="title">Full Stack Developer</h1>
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
                onClick={() => scrollToSection(card.sectionId)}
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
          {/* Sections hidden when chatting initially, or we can keep them below */}
        </div>
      </main>

      {/* Sections component rendered below */}

    </>
  );
}

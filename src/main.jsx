
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [section, setSection] = useState("Home");
  const [question, setQuestion] = useState("");
  const [assistant, setAssistant] = useState("");

  const features = [
    ["🎓", "Education", "Class 1–PhD"],
    ["🌍", "Courses", "MBA, MCA..."],
    ["🏛️", "Universities", "Worldwide"],
    ["💼", "Business", "Ideas"],
    ["🏢", "Government", "Jobs"],
    ["📝", "Job Exam", "Preparation"]
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🌍</div>
        <div>
          <h1>VAIBHAV</h1>
          <h2>FUTURE BOOK <span>AI</span></h2>
          <p>Your AI Study & Career Partner 👑</p>
        </div>
        <div className="settings">🔔 ⚙️</div>
      </header>

      <div className="welcome">
        <h2>👋 Hello, Vaibhav!</h2>
        <p>What would you like to learn today?</p>
      </div>

      <h3 className="heading">Meet Your AI Assistants</h3>

      <div className="assistants">
        <div className="assistant vijay">
          <div className="avatar">👨🏻‍💻</div>
          <h2>Vijay AI</h2>
          <p>Your Study & Career Guide</p>
          <button onClick={() => setAssistant("Vijay AI")}>
            Chat Now →
          </button>
        </div>

        <div className="assistant priya">
          <div className="avatar">👩🏻‍💻</div>
          <h2>Priya AI</h2>
          <p>Your Study & Support Friend</p>
          <button onClick={() => setAssistant("Priya AI")}>
            Chat Now →
          </button>
        </div>
      </div>

      <div className="vraj">
        👑 V Raj
      </div>

      <h3 className="heading">Explore Your Future</h3>

      <div className="features">
        {features.map((item, index) => (
          <button
            className={"feature feature" + index}
            key={item[1]}
            onClick={() => setSection(item[1])}
          >
            <span>{item[0]}</span>
            <b>{item[1]}</b>
            <small>{item[2]}</small>
          </button>
        ))}
      </div>

      <div className="extra">
        <button onClick={() => setSection("All Languages")}>
          🌐 All Languages →
        </button>
        <button onClick={() => setSection("AI Tools")}>
          🚀 AI Tools →
        </button>
        <button onClick={() => setSection("Future Planner")}>
          📅 Personal Future Planner →
        </button>
      </div>

      <div className="chatbox">
        <h3>{assistant || "🤖 AI Study Assistant"}</h3>
        <p>
          {assistant
            ? "Welcome! What would you like help with?"
            : "Ask your study, career or business question."}
        </p>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Write your question here..."
        />
        <button onClick={() => {
          if (question.trim()) {
            setSection("Your question: " + question);
          }
        }}>
          Send Question →
        </button>
      </div>

      {section !== "Home" && (
        <div className="result">
          <h3>{section}</h3>
          <p>This section is ready for the next development stage.</p>
          <button onClick={() => setSection("Home")}>
            ← Back to Home
          </button>
        </div>
      )}

      <footer>
        👑 Powered by Vaibhav Wasade4-dev
        <p>Study • Career • Business • Success</p>
      </footer>

      <nav className="bottom">
        <button onClick={() => setSection("Home")}>🏠<small>Home</small></button>
        <button onClick={() => setSection("Chat")}>💬<small>Chat</small></button>
        <button onClick={() => setSection("AI")}>👑<small>AI</small></button>
        <button onClick={() => setSection("AI Tools")}>▦<small>Tools</small></button>
        <button onClick={() => setSection("More")}>☰<small>More</small></button>
      </nav>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

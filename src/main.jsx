
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <h1>📚 VAIBHAV FUTURE BOOK</h1>
      <h2>Your AI Learning Partner</h2>
      <p>Learn Anything, Anywhere, Anytime!</p>

      <select>
        <option>English</option>
        <option>हिन्दी</option>
        <option>मराठी</option>
        <option>Español</option>
      </select>

      <h2>What do you want to learn?</h2>

      <div className="menu">
        <button>📖 School Education</button>
        <button>🎓 College & University</button>
        <button>💻 Computer & Technology</button>
        <button>🤖 AI Study Assistant</button>
        <button>🏢 Government Jobs</button>
        <button>💼 Private Jobs</button>
        <button>🚀 Business Ideas</button>
        <button>🌍 Learn Languages</button>
      </div>

      <p>Powered by VAIBHAV FUTURE BOOK AI</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

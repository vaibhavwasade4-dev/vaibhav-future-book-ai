
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [language, setLanguage] = useState("हिन्दी");
  const [section, setSection] = useState("");
  const [question, setQuestion] = useState("");

  const translations = {
    "हिन्दी": {
      subtitle: "आपका स्मार्ट AI शिक्षा साथी",
      heading: "आप क्या सीखना चाहते हैं?",
      ai: "AI स्टडी असिस्टेंट",
      ask: "अपना सवाल यहाँ लिखें...",
      send: "सवाल भेजें",
      subjects: ["स्कूल शिक्षा", "कॉलेज और यूनिवर्सिटी",
      "कंप्यूटर और टेक्नोलॉजी", "सरकारी नौकरी",
      "प्राइवेट नौकरी", "बिजनेस आइडियाज", "नई भाषाएँ"]
    },
    "मराठी": {
      subtitle: "तुमचा स्मार्ट AI शिक्षण साथी",
      heading: "तुम्हाला काय शिकायचे आहे?",
      ai: "AI अभ्यास सहाय्यक",
      ask: "तुमचा प्रश्न लिहा...",
      send: "प्रश्न पाठवा",
      subjects: ["शालेय शिक्षण", "कॉलेज आणि विद्यापीठ",
      "कॉम्प्युटर आणि टेक्नॉलॉजी", "सरकारी नोकरी",
      "खाजगी नोकरी", "व्यवसाय कल्पना", "नवीन भाषा"]
    },
    "English": {
      subtitle: "Your Smart AI Learning Partner",
      heading: "What do you want to learn?",
      ai: "AI Study Assistant",
      ask: "Write your question here...",
      send: "Send Question",
      subjects: ["School Education", "College & University",
      "Computer & Technology", "Government Jobs",
      "Private Jobs", "Business Ideas", "Learn Languages"]
    }
  };

  const t = translations[language];

  return (
    <div className="app">
      <header className="top">
        <h1>📚 VAIBHAV FUTURE BOOK</h1>
        <p>{t.subtitle}</p>
      </header>

      <div className="language">
        <label>🌍 Language / भाषा</label>
        <select value={language}
          onChange={(e) => setLanguage(e.target.value)}>
          <option>हिन्दी</option>
          <option>मराठी</option>
          <option>English</option>
        </select>
      </div>

      <h2>{t.heading}</h2>

      <div className="menu">
        {t.subjects.map((item, index) => (
          <button key={index}
            onClick={() => setSection(item)}>
            {["📚","🎓","💻","🏛️","💼","🚀","🌍"][index]} {item}
          </button>
        ))}
      </div>

      <div className="assistant">
        <h2>🤖 {t.ai}</h2>
        <p>VAIBHAV FUTURE BOOK AI</p>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.ask}
        />
        <button onClick={() =>
          setSection("AI सुविधा अभी सर्वर से जोड़नी बाकी है।")}>
          {t.send}
        </button>
      </div>

      {section && (
        <div className="result">
          <h2>{section}</h2>
          <p>यह सुविधा तैयार करने का अगला चरण है।</p>
          <button onClick={() => setSection("")}>Back / वापस</button>
        </div>
      )}

      <footer>
        <p>© 2026 VAIBHAV FUTURE BOOK AI</p>
        <p>Learn Anything, Anywhere, Anytime 🌍</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

import React, { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("");

  const moods = [
    { name: "Happy", emoji: "😊", color: "#FFD93D" },
    { name: "Sad", emoji: "😢", color: "#74C0FC" },
    { name: "Angry", emoji: "😡", color: "#FF6B6B" },
    { name: "Relaxed", emoji: "😌", color: "#95D5B2" },
    { name: "Excited", emoji: "🤩", color: "#B197FC" }
  ];

  return (
    <div className="app" style={{ backgroundColor: mood.color || "#f5f5f5" }}>
      <div className="container">
        <h1>🌈 Mood Tracker</h1>
        <p>Select your mood and see the vibe change!</p>

        <div className="mood-container">
          {moods.map((m) => (
            <button
              key={m.name}
              className="mood-btn"
              onClick={() => setMood(m)}
            >
              <span>{m.emoji}</span>
              <p>{m.name}</p>
            </button>
          ))}
        </div>

        {mood && (
          <div className="result">
            <h2>You are feeling {mood.name} {mood.emoji}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
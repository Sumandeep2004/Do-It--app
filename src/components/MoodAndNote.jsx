import React, { useState } from "react";

function MoodAndNote() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");

  const handleMoodChange = (e) => {
    setMood(e.target.value);
  };

  const handleNoteChange = (e) => {
    setNote(e.target.value);
  };

  return (
    <div className="mood-note-container">
      {/* Mood Selector Section */}
      <div className="mood-box">
        <h2>How are you feeling today?</h2>
        <select value={mood} onChange={handleMoodChange}>
          <option value="">Select your mood</option>
          <option value="Happy">😊 Happy</option>
          <option value="Sad">😢 Sad</option>
          <option value="Excited">🤩 Excited</option>
          <option value="Tired">🥱 Tired</option>
          <option value="Angry">😡 Angry</option>
          <option value="Calm">😌 Calm</option>
          <option value="Motivated">🔥 Motivated</option>
          <option value="Stressed">😣 Stressed</option>
        </select>

        {mood && (
          <p>
            You’re feeling <span className="highlight">{mood}</span> today.
          </p>
        )}
      </div>

      {/* Note Section */}
      <div className="note-box">
        <h2>Want to tell something about your day?</h2>
        <textarea
          value={note}
          onChange={handleNoteChange}
          placeholder="Write your thoughts here..."
          rows="6"
        />
      </div>
    </div>
  );
}

export default MoodAndNote;

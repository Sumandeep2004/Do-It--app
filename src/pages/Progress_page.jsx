import { useEffect, useState } from "react";
import Dash_nav from "../components/Dash_nav";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Footer from "../components/Footer";

function Progress_page() {
  const [aiFeedback, setAiFeedback] = useState("Analyzing your progress...");
  const [loading, setLoading] = useState(true);
  const [summaryData, setSummaryData] = useState(null);

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  const user = JSON.parse(localStorage.getItem("user"));
  const username = user?.name || "User";

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const moodData = JSON.parse(localStorage.getItem("moodHistory")) || [];
    const notesData = JSON.parse(localStorage.getItem("noteHistory")) || [];

    const completedTasks = tasks.filter((t) => t.done).length;
    const totalTasks = tasks.length;

   
    const recentMoods = moodData
      .slice(-5)
      .map((m) => `${m.date}: ${m.mood}`)
      .join(", ");
    const recentNotes = notesData
      .slice(-3)
      .map((n) => `${n.date}: ${n.note}`)
      .join("\n");

    const summary = {
      completedTasks,
      totalTasks,
      recentMoods,
      recentNotes,
    };

    setSummaryData(summary);

    async function generateInsight() {
      try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `
        Analyze ${username}'s recent progress based on this data:
        - Tasks completed: ${completedTasks} out of ${totalTasks}
        - Recent moods: ${recentMoods || "No moods recorded"}
        - Journal entries: ${recentNotes || "No journal notes yet"}
        
        Write a short progress report (under 100 words) that:
        1. Reflects their emotional and productivity balance.
        2. Motivates them to stay consistent.
        3. Highlights what they’re doing well and what to improve.
        Make it sound supportive and natural.
        `;

        const result = await model.generateContent(prompt);
        const response = result.response.text();

        setAiFeedback(response.trim());
      } catch (err) {
        console.error("AI analysis failed:", err);
        setAiFeedback(
          "Keep going! Your progress is shaping up beautifully. 🌱"
        );
      } finally {
        setLoading(false);
      }
    }

    generateInsight();
  }, [API_KEY]);

  return (
    <>
      <Dash_nav />
      <div className="progress-container">
        <h1 className="progress-title">📊 Your Progress Insights</h1>

        {summaryData && (
          <div className="summary-cards">
            <div className="summary-card tasks-card">
              <h3>🗓 Tasks Summary</h3>
              <p>
                Completed: <strong>{summaryData.completedTasks}</strong> /{" "}
                {summaryData.totalTasks}
              </p>
            </div>

            <div className="summary-card mood-card">
              <h3>💭 Recent Moods</h3>
              <p>{summaryData.recentMoods || "No mood data yet"}</p>
            </div>

            <div className="summary-card note-card">
              <h3>📔 Journal Highlights</h3>
              <p>{summaryData.recentNotes || "No notes recorded yet"}</p>
            </div>
          </div>
        )}

        <div className="ai-section">
          <h2>✨ AI Reflection</h2>
          {loading ? (
            <p className="loading-text">Analyzing your journey...</p>
          ) : (
            <p className="ai-text">“{aiFeedback}”</p>
          )}
        </div>
       
      </div>
       <Footer />
    </>
  );
}

export default Progress_page;

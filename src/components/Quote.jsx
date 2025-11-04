import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
const user = JSON.parse(localStorage.getItem("user"));
const username = user?.name || "User";
function Quote() {
  const [quote, setQuote] = useState("Loading a fresh motivational quote...");
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  useEffect(() => {
    async function fetchQuote() {
      try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `Give me a short motivational quote to inspire ${username} to stay consistent and productive today. Keep it under 20 words.Avoid repeating previous quotes`;
        const result = await model.generateContent(prompt);
        const response = result.response.text();

        setQuote(response.trim());
      } catch (error) {
        console.error("Error fetching quote:", error);
        setQuote("Stay positive, stay productive! ✨");
      }
    }

    fetchQuote();
  }, [API_KEY]);

  return <div className="quote">“{quote}”</div>;
}

export default Quote;

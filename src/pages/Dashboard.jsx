import Footer from '../components/Footer'
import Dash_nav from "../components/Dash_nav";
import Greetings from "../components/Greetings";
import Quote from "../components/Quote";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect,useState } from "react";
import MoodAndNote from "../components/MoodAndNote";
function Dashboard({ setUser }) {
  
   const [streak, setStreak] = useState(0);
  const navigate = useNavigate();
 useEffect(() => {
    const today = new Date().toDateString();
    const lastActive = localStorage.getItem("lastActiveDate");
    const currentStreak = Number(localStorage.getItem("streak") || 0);

    if (!lastActive) {
      localStorage.setItem("streak", 1);
      localStorage.setItem("lastActiveDate", today);
      setStreak(1);
    } else {
      const lastDate = new Date(lastActive);
      const diffDays =
        (new Date(today) - lastDate) / (1000 * 60 * 60 * 24);

      if (diffDays === 1) {
        localStorage.setItem("streak", currentStreak + 1);
        localStorage.setItem("lastActiveDate", today);
        setStreak(currentStreak + 1);
      } else if (diffDays > 1) {
        localStorage.setItem("streak", 1);
        localStorage.setItem("lastActiveDate", today);
        setStreak(1);
      } else {
        setStreak(currentStreak);
      }
    }
  }, []);
  
  const cards = [
    {
      title: `🔥 ${streak}-day Streak`,
      description: "Keep your daily consistency strong!",
      onClick: null,
      bg: "linear-gradient(135deg, #fb923c, #ef4444)",
    },
    {
      title: "🎯 Set New Goals",
      description: "Plan what you want to achieve today.",
      onClick: () => navigate("/task_page"),
      bg: "linear-gradient(135deg, #4ade80, #10b981)",
    },
    {
      title: "📈 Track Your Progress",
      description: "See how far you’ve come on your journey.",
      onClick: () => navigate("/progress_page"),
      bg: "linear-gradient(135deg, #60a5fa, #6366f1)",
    },
  ];
  

  return (
    <div >
      <Dash_nav setUser={setUser} />
      <Greetings />
      <Quote />
<div  className="dashboard-container">
<div className="dashboard-grid">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
            onClick={card.onClick}
            className="dashboard-card"
            style={{ background: card.bg }}
          >
            <h3 className="card-title">{card.title}</h3>
            <p className="card-description">{card.description}</p>
          </motion.div>
        ))}
      </div>
</div>

<MoodAndNote/>
 <Footer/>     
    </div>
  );
}

export default Dashboard;

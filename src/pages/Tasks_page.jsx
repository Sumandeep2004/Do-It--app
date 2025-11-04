import { useState, useEffect } from "react";
import Dash_nav from "../components/Dash_nav";
import Calendar from "react-calendar";
import Footer from "../components/Footer";
import "react-calendar/dist/Calendar.css";

function Tasks_page() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");

  const [date, setDate] = useState(new Date());
  const [futureGoals, setFutureGoals] = useState(() => {
    const saved = localStorage.getItem("futureGoals");
    return saved ? JSON.parse(saved) : {};
  });
  const [newGoal, setNewGoal] = useState("");

  useEffect(() => {
   
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("futureGoals", JSON.stringify(futureGoals));
  }, [tasks, futureGoals]);

 
  useEffect(() => {
    const todayKey = new Date().toDateString();
    const storedGoals = JSON.parse(localStorage.getItem("futureGoals")) || {};
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if (storedGoals[todayKey]?.length > 0) {
      const todayGoals = storedGoals[todayKey].map((goal) => ({
        id: Date.now() + Math.random(),
        text: goal,
        done: false,
      }));

      
      const updatedTasks = [...todayGoals, ...storedTasks];
      setTasks(updatedTasks);

      
      delete storedGoals[todayKey];
      setFutureGoals(storedGoals);

      
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      localStorage.setItem("futureGoals", JSON.stringify(storedGoals));
    }
  }, []);

  const addTask = () => {
    if (newTask.trim() === "") return;
    const newEntry = { id: Date.now(), text: newTask, done: false };
    setTasks([newEntry, ...tasks]);
    setNewTask("");
  };

  const toggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id));

  const addGoal = () => {
    if (newGoal.trim() === "") return;
    const dateKey = date.toDateString();
    const updatedGoals = {
      ...futureGoals,
      [dateKey]: [...(futureGoals[dateKey] || []), newGoal],
    };
    setFutureGoals(updatedGoals);
    setNewGoal("");
  };

  const deleteGoal = (goalText) => {
    const dateKey = date.toDateString();
    const updatedGoals = {
      ...futureGoals,
      [dateKey]: futureGoals[dateKey].filter((g) => g !== goalText),
    };
    setFutureGoals(updatedGoals);
  };

  return (
    <>
      <Dash_nav />
      <div className="tasks-page">
        <h2 className="tasks-title">Today's Goals ✨</h2>
        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="no-task-text">No tasks yet! Add one 😊</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.done ? "done" : ""}`}
              >
                <span onClick={() => toggleDone(task.id)}>{task.text}</span>
                <button onClick={() => deleteTask(task.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className="task-input">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
          />
          <button onClick={addTask}>Add</button>
        </div>

        <h2 className="calendar-title">📅 Plan Future Goals</h2>

        <div className="calendar-container">
          <Calendar onChange={setDate} value={date} />
        </div>

        <p className="selected-date">Selected: {date.toDateString()}</p>

        <div className="goal-input">
          <input
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            placeholder="Add a goal for this date..."
          />
          <button onClick={addGoal}>Add Goal</button>
        </div>

        <div className="goal-list">
          {futureGoals[date.toDateString()]?.length > 0 ? (
            futureGoals[date.toDateString()].map((goal, index) => (
              <div key={index} className="goal-item">
                <span>{goal}</span>
                <button onClick={() => deleteGoal(goal)}>✕</button>
              </div>
            ))
          ) : (
            <p className="no-task-text">No goals set for this day.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Tasks_page;

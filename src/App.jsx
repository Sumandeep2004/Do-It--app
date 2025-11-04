// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Home_page from "./pages/Home_page";
// import Dashboard from "./pages/Dashboard";
// import Login_page from "./pages/Login_page";

// function App() {
//   const [user, setUser] = useState(() => {
//     const savedUser = localStorage.getItem("user");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   // ✅ Keep React state synced with localStorage in real time
//   useEffect(() => {
//     const handleStorageChange = () => {
//       const savedUser = localStorage.getItem("user");
//       setUser(savedUser ? JSON.parse(savedUser) : null);
//     };

//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   // ✅ Direct conditional rendering, no flicker / refresh issue
//   return (
//     <Router>
//       <Routes>
//         <Route
//           path="/"
//           element={user ? <Navigate to="/dashboard" replace /> : <Home_page />}
//         />

//         <Route
//           path="/login"
//           element={
//             user ? (
//               <Navigate to="/dashboard" replace />
//             ) : (
//               <Login_page setUser={setUser} />
//             )
//           }
//         />

//         <Route
//           path="/dashboard"
//           element={
//             user ? (
//               <Dashboard user={user} setUser={setUser} />
//             ) : (
//               <Navigate to="/" replace />
//             )
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home_page from "./pages/Home_page";
import Dashboard from "./pages/Dashboard";
import Login_page from "./pages/Login_page";
import Tasks_page from './pages/Tasks_page';
import Progress_page from './pages/Progress_page';
import { useAuth } from "./AuthContext";

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" replace /> : <Home_page />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" replace /> : <Login_page />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/" replace />}
        />
         <Route path="/task_page" element={<Tasks_page />} />
        <Route path="/progress_page" element={<Progress_page />} />
      </Routes>
    </Router>
  );
}

export default App;

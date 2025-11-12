import { useNavigate, Link } from "react-router-dom";
import "../App.css";
import logo from "../assets/logo.png";
import { BiLogOut } from "react-icons/bi";
import { useAuth } from "../AuthContext"; 

function Dash_nav() {
  const navigate = useNavigate();
  const { setUser } = useAuth(); 

  const handleLogout = () => {
   
    localStorage.removeItem("user");

    
    setUser(null);

    
    setTimeout(() => {
      navigate("/", { replace: true });
    }, 100);
  };

  return (
    <div className="navbar">
      <div>
        <img src={logo} alt="logo" />
      </div>
      <div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/task_page">Tasks</Link>
          </li>
          <li>
            <Link to="/progress_page">Your Progress</Link>
          </li>
          <li>
            <button
              className="btn btn-outline-danger logout_btn"
              onClick={handleLogout}
              style={{ display: "flex", alignItems: "center" }}
            >
              <BiLogOut size={20} style={{ marginRight: "6px" }} />
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Dash_nav;

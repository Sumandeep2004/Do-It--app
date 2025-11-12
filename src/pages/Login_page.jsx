import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FcGoogle } from "react-icons/fc";
import { Modal } from "bootstrap";
import { useEffect, useState } from "react";
import { auth, provider, signInWithPopup } from "../firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext"; 

function Login_page() {
  const { setUser } = useAuth(); // ✅ Global user setter
  const [loginData, setLoginData] = useState({ name: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // ✅ Auto-open login modal
  useEffect(() => {
    const modalElement = document.getElementById("loginModal");
    if (modalElement) {
      const modal = new Modal(modalElement);
      modal.show();
    }

    // ✅ If already logged in
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      Swal.fire({
        title: `Welcome back, ${JSON.parse(savedUser).name || "User"}!`,
        text: "Redirecting to your Dashboard 😎",
        icon: "info",
        timer: 1200,
        showConfirmButton: false,
      });
      setTimeout(() => {
  navigate("/dashboard", { replace: true });
  window.dispatchEvent(new Event("userLoggedIn")); // This triggers Dashboard update
}, 1000);
    }
  }, [navigate]);

  // ✅ Handle login input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  // ✅ Handle signup input
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData({ ...signupData, [name]: value });
  };

  // ✅ Login Logic
  const handleLogin = (e) => {
    e.preventDefault();
    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!registeredUser) {
      Swal.fire({
        title: "No Account Found 😕",
        text: "Please register before logging in!",
        icon: "warning",
      });
      return;
    }

    if (
      loginData.name === registeredUser.name &&
      loginData.password === registeredUser.password
    ) {
      localStorage.setItem("user", JSON.stringify(loginData));
      setUser(loginData); // ✅ Instantly updates everywhere

      Swal.fire({
        title: `Welcome ${loginData.name}!`,
        text: "You have logged in successfully 🎉",
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
      });

      setTimeout(() => navigate("/dashboard", { replace: true }), 1000);
    } else {
      Swal.fire({
        title: "Invalid Credentials ❌",
        text: "Please check your name or password.",
        icon: "error",
      });
    }
  };

  // ✅ Signup Logic
  const handleSignup = (e) => {
    e.preventDefault();

    if (!signupData.name || !signupData.email || !signupData.password) {
      Swal.fire({
        title: "Missing Details ⚠️",
        text: "Please fill all the fields before signing up.",
        icon: "warning",
      });
      return;
    }

    localStorage.setItem("registeredUser", JSON.stringify(signupData));

    Swal.fire({
      title: `Account Created 🎉`,
      text: "You can now login with your credentials.",
      icon: "success",
      confirmButtonColor: "#198754",
    });
  };

  // ✅ Google Login
  const handleGoogleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const userData = {
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        };

        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData); // ✅ Context updated immediately

        Swal.fire({
          title: `Welcome ${result.user.displayName}!`,
          text: "Signed in successfully with Google 🌐",
          icon: "success",
          timer: 1000,
          showConfirmButton: false,
        });

        setTimeout(() => navigate("/dashboard", { replace: true }), 1000);
      })
      .catch((error) => {
        console.error("Google Sign-in Error:", error);
        Swal.fire({
          title: "Login Failed 😢",
          text: "There was a problem signing in with Google.",
          icon: "error",
        });
      });
  };

  return (
    <div>
      {/* LOGIN MODAL */}
      <div
        className="modal fade"
        id="loginModal"
        aria-hidden="true"
        aria-labelledby="loginModalLabel"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="loginModalLabel">
                Login
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label htmlFor="loginName" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="loginName"
                    name="name"
                    onChange={handleChange}
                    value={loginData.name}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="loginPassword" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="loginPassword"
                    name="password"
                    onChange={handleChange}
                    value={loginData.password}
                    placeholder="Enter your password"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 mb-2">
                  Login
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
                  onClick={handleGoogleLogin}
                >
                  <FcGoogle size={22} />
                  <span>Continue with Google</span>
                </button>
              </form>
            </div>

            <div className="modal-footer">
              <p className="text-center w-100 mb-0">
                Don’t have an account?{" "}
                <button
                  className="btn btn-link p-0"
                  data-bs-target="#signupModal"
                  data-bs-toggle="modal"
                >
                  Register
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SIGNUP MODAL */}
      <div
        className="modal fade"
        id="signupModal"
        aria-hidden="true"
        aria-labelledby="signupModalLabel"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="signupModalLabel">
                Create Account
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSignup}>
                <div className="mb-3">
                  <label htmlFor="signupName" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="signupName"
                    name="name"
                    value={signupData.name}
                    onChange={handleSignupChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="signupEmail" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="signupEmail"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="signupPassword" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="signupPassword"
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="Create a password"
                  />
                </div>

                <button type="submit" className="btn btn-success w-100 mb-2">
                  Sign Up
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
                  onClick={handleGoogleLogin}
                >
                  <FcGoogle size={22} />
                  <span>Continue with Google</span>
                </button>
              </form>
            </div>

            <div className="modal-footer">
              <p className="text-center w-100 mb-0">
                Already have an account?{" "}
                <button
                  className="btn btn-link p-0"
                  data-bs-target="#loginModal"
                  data-bs-toggle="modal"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login_page; 

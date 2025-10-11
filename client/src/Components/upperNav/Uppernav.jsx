import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./uppernav.css";

function Uppernav() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // to update navbar on route change

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("authToken");
      setIsLoggedIn(!!token);
    };

    // Run once initially
    checkAuth();

    // Update when storage changes (e.g., login/logout in another tab)
    window.addEventListener("storage", checkAuth);

    // Also re-check when route changes (for same-tab login)
    checkAuth();

    return () => window.removeEventListener("storage", checkAuth);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("storage")); // trigger updates across app
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-grey navbar-dark px-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Fitness Tracker
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/nutrition">
                    Nutrition Log
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/workout">
                    Workout
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/userprofile">
                    Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="nav-link nav-link-ltr btn btn-link"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-ltr" to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Uppernav;

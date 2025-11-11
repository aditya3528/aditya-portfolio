import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const auth = getAuth();

  // ✅ Toggle Hamburger Menu
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  // ✅ Close menu when route changes (fix for mobile)
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // ✅ Track Firebase Authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  // ✅ Logout functionality
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="logo">Aditya Pratap Singh</div>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          About
        </Link>

        <Link
          to="/projects"
          className={location.pathname === "/projects" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Projects
        </Link>

        <a
          href="/Aditya_Pratap_Singh_Resume.pdf"
          download="Aditya_Pratap_Singh_Resume.pdf"
          className="resume-btn"
          onClick={() => setMenuOpen(false)}
        >
          Resume
        </a>

        <Link
          to="/contact"
          className={location.pathname === "/contact" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>

        {/* ✅ Conditional Rendering for Auth */}
        {!user ? (
          <Link
            to="/auth"
            className={location.pathname === "/auth" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Login / Signup
          </Link>
        ) : (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        )}
      </div>

      {/* ✅ Hamburger Menu Button */}
      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
    </nav>
  );
}

export default Navbar;

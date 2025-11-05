import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">🎓 Peer Teaching Portal</h2>
      <div className="nav-links">
        <Link to="/" className="btn-nav">🏠 Home</Link>
        <Link to="/add-session" className="btn-nav">➕ Add Session</Link>
        <Link to="/about" className="btn-nav">ℹ️ About</Link>
      </div>
    </nav>
  );
};

export default Navbar;

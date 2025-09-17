import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header style={headerStyle}>
      <nav style={navStyle}>
        <Link className="header-link" style={linkStyle} to="/">Home</Link>
        <Link className="header-link" style={linkStyle} to="/about">About</Link>
        <Link className="header-link" style={linkStyle} to="/services">Services</Link>
        <Link className="header-link" style={linkStyle} to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

// Inline styles (optional, you can replace with CSS)
const headerStyle: React.CSSProperties = {
    display: "flex",
  flexDirection: "row",
  alignItems: "center",
  width: "80%",
  justifyContent: "space-around",
  backgroundColor: "#9c82daff",
  position: "fixed",
  top: 5,
  right: 1,
  color: "#fff",
  zIndex: 1000,
};

const navStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  width: "100%",
  justifyContent: "space-around",
  margin: "0px 15px",
};

const linkStyle: React.CSSProperties = {
  color: "#0f0f0eff",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "18px",
  margin: "0 15px",
};

export default Header;

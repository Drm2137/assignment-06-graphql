import React from "react";
import { useTheme } from "../theme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 24px",
    background: isDark ? "#0d0d0f" : "#f5f5f5",
    color: isDark ? "white" : "black",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  };

  const badgeStyle = {
    padding: "6px 14px",
    borderRadius: "12px",
    background: isDark ? "#1a1a1e" : "#e0e0e0",
    boxShadow: isDark
      ? "0 0 12px rgba(120,120,255,0.4)"
      : "0 0 6px rgba(0,0,0,0.2)",
    textAlign: "right",
    fontSize: "0.85rem",
    fontWeight: "600",
    color: isDark ? "#dcdcff" : "#333",
  };

  const toggleStyle = {
    padding: "8px 18px",
    borderRadius: "20px",
    cursor: "pointer",
    background: isDark ? "#4a4aff" : "#d0d0ff",
    color: "white",
    boxShadow: isDark
      ? "0 0 10px #4a4aff"
      : "0 0 10px rgba(100,100,255,0.5)",
  };

  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: "700", fontSize: "1.2rem" }}>
        <span style={{ color: "#bb86fc" }}>● </span>
        CSCI 6333 · GraphQL Demo
      </div>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <div style={badgeStyle}>
          Mohana Akhil Verma Kalidindi <br />
          <span style={{ fontSize: "0.75rem" }}>B00123710 · Assignment 06</span>
        </div>

        <button style={toggleStyle} onClick={toggleTheme}>
          {isDark ? "Light 🌞" : "Dark 🌙"}
        </button>
      </div>
    </nav>
  );
}

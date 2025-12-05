import React from "react";
import Navbar from "./Components/Navbar";
import GraphQLDemo from "./Components/GraphQLDemo";
import { useTheme } from "./theme";

function App() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const appStyle = {
    background: isDark ? "#0b0b0d" : "#fafafa",
    minHeight: "100vh",
    color: isDark ? "white" : "black",
    paddingTop: "20px",
  };

  const containerStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px",
    background: isDark ? "#131316" : "white",
    borderRadius: "14px",
    boxShadow: isDark
      ? "0 0 40px rgba(140,120,255,0.2)"
      : "0 0 12px rgba(0,0,0,0.1)",
  };

  return (
    <div style={appStyle}>
      <Navbar />

      <div style={containerStyle}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          Assignment 06 · GraphQL API (Query, Update & Delete)
        </h1>

        <GraphQLDemo />
      </div>
    </div>
  );
}

export default App;

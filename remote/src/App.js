import React from "react";

const cardStyle = {
  border: "1px solid var(--color-border)",
  background: "var(--color-bg)",
  padding: "1.5rem",
  borderRadius: "var(--radius-md)",
  boxShadow: "var(--shadow-sm)",
  width: "100%",
  maxWidth: "480px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "200px",
};

export const App = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1.5rem",
      minHeight: "100vh",
      padding: "2rem",
      fontFamily: "Inter, system-ui",
      color: "var(--color-text)",
      background: "var(--color-bg)",
      textAlign: "center",
    }}
  >
    <h1 style={{ margin: 0, color: "var(--color-primary-strong)" }}>Esta é a tela Remote</h1>
    <div style={cardStyle}>
      <h2 style={{ margin: 0, color: "var(--color-primary-strong)" }}>Aplicação Remote</h2>
    </div>
    <a href="http://localhost:3000" className="button" style={{ textDecoration: "none" }}>
      Ir para Host
    </a>
  </div>
);

export default App;

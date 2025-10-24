import React from "react";

const cardStyle = {
  border: "1px solid var(--color-border)",
  background: "var(--color-bg)",
  padding: "1.5rem",
  borderRadius: "var(--radius-md)",
  boxShadow: "var(--shadow-sm)",
  width: "100%",
  maxWidth: "480px",
};

const HostCard = () => (
  <div style={cardStyle}>
    <h2 style={{ margin: 0, color: "var(--color-primary-strong)" }}>Aplicação Host</h2>
  </div>
);

export const App = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "1.5rem",
      minHeight: "100vh",
      background: "var(--color-bg)",
      color: "var(--color-text)",
      padding: "2rem",
      fontFamily: "Inter, system-ui",
      textAlign: "center",
    }}
  >
    <header>
      <h1 style={{ margin: 0, color: "var(--color-primary-strong)" }}>Esta é a tela Host</h1>
    </header>
    <section style={{ width: "100%", maxWidth: "480px" }}>
      <HostCard />
    </section>
    <a href="http://localhost:4000" className="button" style={{ textDecoration: "none" }}>
      Ir para Remote
    </a>
  </div>
);

export default App;

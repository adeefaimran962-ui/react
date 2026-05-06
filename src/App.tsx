import React, { useState } from "react";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className={theme}>
      {/* Navbar */}
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <h2>FitPro</h2>

        <button onClick={toggleMenu}>Menu</button>

        {menuOpen && (
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Programs</li>
            <li>Contact</li>
            <li>Login</li>
          </ul>
        )}

        <button onClick={toggleTheme}>
          Switch to {theme === "dark" ? "Light" : "Dark"}
        </button>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: "40px", textAlign: "center" }}>
        <h1>Transform Your Body</h1>
        <p>Transform Your Life</p>

        <button>Start Your Journey</button>
      </section>

      {/* Features */}
      <div style={{ display: "flex", gap: "10px", padding: "20px" }}>
        <div>💪 Strength Training</div>
        <div>🔥 HIIT</div>
        <div>🧘 Yoga</div>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", marginTop: "20px" }}>
        <p>© 2026 FitPro</p>
      </footer>
    </div>
  );
}

export default Home;
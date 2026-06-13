import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import RegistrationPage from "./pages/RegistrationPage";
import StudentListPage from "./pages/StudentListPage";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div style={styles.pageWrapper}>
        {/* ── Navbar ── */}
        <nav style={styles.nav}>
          <div style={styles.navBrand}>
            <span style={styles.navIcon}>🎓</span>
            <span style={styles.navTitle}>EduRegister</span>
          </div>
          <div style={styles.navLinks}>
            <NavLink
              to="/"
              style={({ isActive }) =>
                isActive
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              ✏️ Register
            </NavLink>
            <NavLink
              to="/students"
              style={({ isActive }) =>
                isActive
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              📋 Students
            </NavLink>
          </div>
        </nav>

        {/* ── Page Content ── */}
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<RegistrationPage />} />
            <Route path="/students" element={<StudentListPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #f5f7ff 0%, #ffe9f3 50%, #e8f4ff 100%)",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    height: "64px",
    background: "linear-gradient(90deg, #667eea 0%, #f64f59 100%)",
    boxShadow: "0 4px 20px rgba(102,126,234,0.4)",
  },
  navBrand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  navIcon: {
    fontSize: "26px",
  },
  navTitle: {
    color: "white",
    fontSize: "20px",
    fontWeight: "800",
    letterSpacing: "0.5px",
  },
  navLinks: {
    display: "flex",
    gap: "8px",
  },
  navLink: {
    color: "rgba(255,255,255,0.8)",
    textDecoration: "none",
    padding: "8px 20px",
    borderRadius: "25px",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  navLinkActive: {
    color: "#667eea",
    backgroundColor: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
  },
  main: {
    maxWidth: "960px",
    margin: "40px auto",
    padding: "0 20px",
  },
};

export default App;

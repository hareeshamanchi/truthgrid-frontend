import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShieldCheck,
  Search,
  LogIn,
  UserPlus,
} from "lucide-react";
import styles from "./PublicNavbar.module.css";

const PublicNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Latest News", path: "/latest-news" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <ShieldCheck size={34} />
          <div>
            <h2>TruthGrid</h2>
            <span>AI News Verification</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className={styles.nav}>
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`${styles.link} ${
                location.pathname === item.path ? styles.active : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className={styles.actions}>
          <button className={styles.searchBtn}>
            <Search size={18} />
          </button>

          <Link to="/login" className={styles.loginBtn}>
            <LogIn size={18} />
            Login
          </Link>

          <Link to="/register" className={styles.registerBtn}>
            <UserPlus size={18} />
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>

          <Link to="/register" onClick={() => setMenuOpen(false)}>
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
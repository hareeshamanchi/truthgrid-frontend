import {
  Dashboard,
  Article,
  Analytics,
  People,
  Notifications,
  Person,
  Logout,
  VerifiedUser,
  Add,
} from "@mui/icons-material";

import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const role = user?.role || "USER";

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <Dashboard />,
      roles: ["USER", "FACT_CHECKER", "ADMIN"],
    },
    {
      title: "News",
      path: "/news",
      icon: <Article />,
      roles: ["USER", "FACT_CHECKER", "ADMIN"],
    },
    {
      title: "Submit News",
      path: "/news/add",
      icon: <Add />,
      roles: ["USER", "FACT_CHECKER", "ADMIN"],
    },
    {
      title: "Notifications",
      path: "/notifications",
      icon: <Notifications />,
      roles: ["USER", "FACT_CHECKER", "ADMIN"],
    },
    {
      title: "Profile",
      path: "/profile",
      icon: <Person />,
      roles: ["USER", "FACT_CHECKER", "ADMIN"],
    },
    {
      title: "Analytics",
      path: "/analytics",
      icon: <Analytics />,
      roles: ["FACT_CHECKER", "ADMIN"],
    },
    {
      title: "Users",
      path: "/users",
      icon: <People />,
      roles: ["ADMIN"],
    },
  ];

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logoSection}>
        <VerifiedUser className={styles.logoIcon} />
        <h2 className={styles.logoText}>TruthGrid</h2>
      </div>

      {/* Navigation */}
      <nav className={styles.navigation}>
        {menuItems
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? `${styles.menuItem} ${styles.active}`
                  : styles.menuItem
              }
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          ))}
      </nav>

      {/* Logout */}
      <div className={styles.bottomSection}>
        <button
          className={styles.logoutButton}
          onClick={handleLogout}
        >
          <Logout />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
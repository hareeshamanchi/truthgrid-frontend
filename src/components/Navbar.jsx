import {
  Search,
  NotificationsNone,
  Menu,
} from "@mui/icons-material";

import {
  Avatar,
  Badge,
  IconButton,
  InputBase,
} from "@mui/material";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import styles from "./Navbar.module.css";

export default function Navbar() {

  const { user } = useContext(AuthContext);

  const fullName = user?.fullName || "Guest";

  const role = user?.role || "USER";

  return (
    <header className={styles.navbar}>

      {/* Left Section */}

      <div className={styles.leftSection}>

        <IconButton className={styles.menuButton}>
          <Menu />
        </IconButton>

        <h2 className={styles.pageTitle}>
          Dashboard
        </h2>

      </div>

      {/* Search */}

      <div className={styles.searchBox}>

        <Search className={styles.searchIcon} />

        <InputBase
          placeholder="Search news, users..."
          className={styles.searchInput}
        />

      </div>

      {/* Right Section */}

      <div className={styles.rightSection}>

        <IconButton className={styles.notificationButton}>

          <Badge
            badgeContent={3}
            color="error"
          >
            <NotificationsNone />
          </Badge>

        </IconButton>

        <div className={styles.profileSection}>

          <Avatar className={styles.avatar}>
            {fullName.charAt(0).toUpperCase()}
          </Avatar>

          <div className={styles.userInfo}>

            <span className={styles.userName}>
              {fullName}
            </span>

            <span className={styles.userRole}>
              {role === "ADMIN"
                ? "Administrator"
                : role === "FACT_CHECKER"
                ? "Fact Checker"
                : "User"}
            </span>

          </div>

        </div>

      </div>

    </header>
  );
}
import {
  Search,
  NotificationsNone,
  Menu,
} from "@mui/icons-material";

import {
  Avatar,
  IconButton,
  InputBase,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

import styles from "./Navbar.module.css";

export default function Navbar() {

  const { user } = useContext(AuthContext);

  const fullName = user?.fullName || "Guest";
  const role = user?.role || "USER";

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleNotificationClick = () => {
    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === "clickaway") return;
    setOpenSnackbar(false);
  };

  return (
    <>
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

          {/* Notification */}
          <Tooltip title="Notifications">
            <IconButton
              className={styles.notificationButton}
              onClick={handleNotificationClick}
            >
              <NotificationsNone />
            </IconButton>
          </Tooltip>

          {/* Profile */}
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

      {/* Coming Soon Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="info"
          variant="filled"
          sx={{ width: "100%" }}
        >
          🔔 Notifications feature is coming soon!
        </Alert>
      </Snackbar>
    </>
  );
}
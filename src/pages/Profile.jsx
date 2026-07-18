import { useContext } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";
import styles from "./Profile.module.css";

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className={styles.profilePage}>
        <div className={styles.profileCard}>
          <div className={styles.avatar}>
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <h2>{user?.name || "User"}</h2>
          <p>{user?.email || "No Email"}</p>

          <div className={styles.info}>
            <div className={styles.item}>
              <span>Name</span>
              <strong>{user?.name || "-"}</strong>
            </div>

            <div className={styles.item}>
              <span>Email</span>
              <strong>{user?.email || "-"}</strong>
            </div>

            <div className={styles.item}>
              <span>Role</span>
              <strong>{user?.role || "USER"}</strong>
            </div>

            <div className={styles.item}>
              <span>Status</span>
              <strong className={styles.active}>
                Active
              </strong>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
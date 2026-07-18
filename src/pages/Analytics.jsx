import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import styles from "./Analytics.module.css";
import { getAnalytics } from "../services/analyticsService";

export default function Analytics() {
  const [analytics, setAnalytics] = useState({
    totalNews: 0,
    verifiedNews: 0,
    fakeNews: 0,
    pendingNews: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const response = await getAnalytics();
      setAnalytics(response);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className={styles.analyticsPage}>
        <div className={styles.header}>
          <h1>Analytics</h1>
          <p>TruthGrid News Analytics Dashboard</p>
        </div>

        {loading ? (
          <div className={styles.loader}>
            Loading...
          </div>
        ) : (
          <div className={styles.grid}>
            <div className={styles.card}>
              <h2>{analytics.totalNews}</h2>
              <p>Total News</p>
            </div>

            <div className={styles.card}>
              <h2>{analytics.verifiedNews}</h2>
              <p>Verified News</p>
            </div>

            <div className={styles.card}>
              <h2>{analytics.fakeNews}</h2>
              <p>Fake News</p>
            </div>

            <div className={styles.card}>
              <h2>{analytics.pendingNews}</h2>
              <p>Pending News</p>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
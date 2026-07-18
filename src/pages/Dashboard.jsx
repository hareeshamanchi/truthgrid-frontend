import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

import styles from "./Dashboard.module.css";

import { getDashboardData } from "../services/dashboardService";
import {
  getAllNews,
  fetchLatestNews,
} from "../services/newsService";

import {
  People,
  Article,
  Verified,
  PendingActions,
  Visibility,
} from "@mui/icons-material";

import { IconButton, CircularProgress } from "@mui/material";

export default function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalNews: 0,
    verifiedNews: 0,
    pendingNews: 0,
  });

  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {

    try {

      setLoading(true);

      await fetchLatestNews();

      const dashboardData = await getDashboardData();
      setDashboard(dashboardData);

      const news = await getAllNews();

      const newsList = news.content || news;

      setRecentNews(newsList.slice(0, 5));

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

  return (
    <>
      <Sidebar />

      <Navbar />

      <main className={styles.dashboard}>

        <section className={styles.header}>

          <div>

            <h1>Welcome Back 👋</h1>

            <p>Monitor fake news activity across the platform.</p>

          </div>

        </section>

        <section className={styles.cards}>

          <StatCard
            title="Total Users"
            value={dashboard.totalUsers}
            icon={<People />}
          />

          <StatCard
            title="Total News"
            value={dashboard.totalNews}
            icon={<Article />}
          />

          <StatCard
            title="Verified News"
            value={dashboard.verifiedNews}
            icon={<Verified />}
          />

          <StatCard
            title="Pending News"
            value={dashboard.pendingNews}
            icon={<PendingActions />}
          />

        </section>

        <section className={styles.recentNews}>

          <div className={styles.tableHeader}>

            <h2>Latest News</h2>

            <button
              className={styles.viewAllButton}
              onClick={() => navigate("/news")}
            >
              View All
            </button>

          </div>

          {loading ? (

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "40px",
              }}
            >
              <CircularProgress />
            </div>

          ) : (

            <table className={styles.newsTable}>

              <thead>

                <tr>

                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Region</th>
                  <th style={{ textAlign: "center" }}>Action</th>

                </tr>

              </thead>

              <tbody>

                {recentNews.length > 0 ? (

                  recentNews.map((news) => (

                    <tr key={news.id || news._id}>

                      <td>{news.title}</td>

                      <td>{news.category}</td>

                      <td>
                        <span className={styles.status}>
                          {news.status}
                        </span>
                      </td>

                      <td>{news.region}</td>

                      <td style={{ textAlign: "center" }}>

                        <IconButton
                          color="primary"
                          onClick={() =>
                            navigate(`/news/${news.id || news._id}`)
                          }
                        >
                          <Visibility />
                        </IconButton>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "30px",
                      }}
                    >
                      No News Available
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          )}

        </section>

      </main>

    </>
  );
}
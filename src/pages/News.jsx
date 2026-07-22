import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";

import {
  Search,
  Visibility,
  Edit,
  Delete,
  Add,
} from "@mui/icons-material";

import {
  IconButton,
  TextField,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import styles from "./News.module.css";

import {
  getAllNews,
  deleteNews,
  searchNews,
} from "../services/newsService";

export default function News() {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const role = user?.role || "USER";

  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadNews = async () => {
    try {
      setLoading(true);

      const response = await getAllNews();

      setNewsList(response.content || response);
    } catch (error) {
      console.error("Error loading news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const handleSearch = async (keyword) => {
    setSearch(keyword);

    if (keyword.trim() === "") {
      loadNews();
      return;
    }

    try {
      setLoading(true);

      const response = await searchNews(keyword);

      setNewsList(response.content || response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (role !== "ADMIN") {
      alert("Only Admin can delete news.");
      return;
    }

    if (!window.confirm("Delete this news?")) return;

    try {
      await deleteNews(id);
      loadNews();
    } catch (error) {
      console.error(error);
    }
  };

  const verdictStyle = (verdict) => {
    switch (verdict) {
      case "REAL":
        return { background: "#16a34a", color: "#fff" };
      case "FAKE":
        return { background: "#dc2626", color: "#fff" };
      case "MISLEADING":
        return { background: "#f59e0b", color: "#fff" };
      default:
        return { background: "#64748b", color: "#fff" };
    }
  };

  const riskColor = (risk) => {
    switch (risk) {
      case "LOW":
        return "green";
      case "MEDIUM":
        return "orange";
      case "HIGH":
        return "red";
      default:
        return "#555";
    }
  };

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className={styles.newsPage}>
        <div className={styles.header}>
          <div>
            <h1>News Management</h1>
            <p>Manage all published and AI verified news.</p>
          </div>

          {(role === "USER" ||
            role === "FACT_CHECKER" ||
            role === "ADMIN") && (
            <button
              className={styles.addButton}
              onClick={() => navigate("/news/add")}
            >
              <Add />
              Add News
            </button>
          )}
        </div>

        <div className={styles.searchSection}>
          <TextField
            placeholder="Search News..."
            className={styles.searchBox}
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </div>

        <div className={styles.tableContainer}>
          {loading ? (
            <div className={styles.loader}>
              <CircularProgress />
            </div>
          ) : (
            <table className={styles.newsTable}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Region</th>
                  <th>AI Verdict</th>
                  <th>Confidence</th>
                  <th>Risk Level</th>
                  <th>Verified</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {newsList.length > 0 ? (
                  newsList.map((news) => (
                    <tr key={news.id || news._id}>
                      <td>{news.title}</td>

                      <td>{news.category}</td>

                      <td>{news.region}</td>

                      <td>
                        <span
                          style={{
                            ...verdictStyle(news.aiVerdict),
                            padding: "6px 12px",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            display: "inline-block",
                          }}
                        >
                          {news.aiVerdict || "UNKNOWN"}
                        </span>
                      </td>

                      <td>
                        <strong>{news.aiConfidence ?? 0}%</strong>
                      </td>

                      <td>
                        <span
                          style={{
                            color: riskColor(news.aiRiskLevel),
                            fontWeight: "bold",
                          }}
                        >
                          {news.aiRiskLevel || "UNKNOWN"}
                        </span>
                      </td>

                      <td>{news.verified ? "✔️" : "❌"}</td>

                      <td>
                        <div className={styles.actions}>
                          <IconButton
                            onClick={() =>
                              navigate(`/news/${news.id || news._id}`)
                            }
                          >
                            <Visibility />
                          </IconButton>

                          {(role === "ADMIN" ||
                            role === "FACT_CHECKER") && (
                            <IconButton
                              onClick={() =>
                                navigate(
                                  `/news/edit/${news.id || news._id}`
                                )
                              }
                            >
                              <Edit />
                            </IconButton>
                          )}

                          {role === "ADMIN" && (
                            <IconButton
                              onClick={() =>
                                handleDelete(news.id || news._id)
                              }
                            >
                              <Delete />
                            </IconButton>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      style={{
                        textAlign: "center",
                        padding: "30px",
                      }}
                    >
                      No news found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </>
  );
}
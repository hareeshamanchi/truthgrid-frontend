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

  // ===========================
  // Load News
  // ===========================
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

  // ===========================
  // Search
  // ===========================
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

  // ===========================
  // Delete
  // ===========================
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

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className={styles.newsPage}>
        {/* Header */}

        <div className={styles.header}>
          <div>
            <h1>News Management</h1>
            <p>Manage all published and pending news.</p>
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

        {/* Search */}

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

        {/* Table */}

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
                  <th>Status</th>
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
                        <span className={styles.status}>
                          {news.status}
                        </span>
                      </td>

                      <td>{news.verified ? "✔" : "✖"}</td>

                      <td>
                        <div className={styles.actions}>
                          {/* View - Everyone */}

                          <IconButton
                            onClick={() =>
                              navigate(`/news/${news.id || news._id}`)
                            }
                          >
                            <Visibility />
                          </IconButton>

                          {/* Edit - Admin & Fact Checker */}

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

                          {/* Delete - Admin Only */}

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
                      colSpan="6"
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
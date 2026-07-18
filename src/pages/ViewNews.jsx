import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getNewsById,
  verifyNews,
  rejectNews,
} from "../services/newsService";

import { toast } from "react-toastify";

import {
  CircularProgress,
  Chip,
  Button,
  Card,
  CardContent,
  Divider,
} from "@mui/material";

import {
  ArrowBack,
  Verified,
  Cancel,
} from "@mui/icons-material";

import styles from "./ViewNews.module.css";

export default function ViewNews() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);

      const data = await getNewsById(id);

      setNews(data);

    } catch (error) {
      console.error(error);
      toast.error("Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    try {

      await verifyNews(news.id || news._id);

      toast.success("News Verified Successfully");

      loadNews();

    } catch (error) {
      console.error(error);
      toast.error("Verification Failed");
    }
  };

  const handleReject = async () => {
    try {

      await rejectNews(news.id || news._id);

      toast.success("News Rejected Successfully");

      loadNews();

    } catch (error) {
      console.error(error);
      toast.error("Reject Failed");
    }
  };

  if (loading) {
    return (
      <>
        <Sidebar />
        <Navbar />

        <main className={styles.loader}>
          <CircularProgress />
        </main>
      </>
    );
  }

  if (!news) {
    return (
      <>
        <Sidebar />
        <Navbar />

        <main className={styles.loader}>
          <h2>News Not Found</h2>
        </main>
      </>
    );
  }

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className={styles.page}>

        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={() => navigate("/news")}
          sx={{ marginBottom: 2 }}
        >
          Back
        </Button>

        <Card className={styles.card}>

          <CardContent>

            <h1>{news.title}</h1>

            <Divider sx={{ mb: 3 }} />

            <div className={styles.row}>
              <strong>Category</strong>
              <span>{news.category}</span>
            </div>

            <div className={styles.row}>
              <strong>Region</strong>
              <span>{news.region}</span>
            </div>

            <div className={styles.row}>
              <strong>Language</strong>
              <span>{news.language}</span>
            </div>

            <div className={styles.row}>
              <strong>Uploaded By</strong>
              <span>{news.uploadedBy}</span>
            </div>

            <div className={styles.row}>
              <strong>Status</strong>

              <Chip
                label={news.status}
                color={
                  news.status === "VERIFIED"
                    ? "success"
                    : news.status === "REJECTED"
                    ? "error"
                    : "warning"
                }
              />
            </div>

            <div className={styles.row}>
              <strong>Verified</strong>

              {news.verified ? (
                <Verified color="success" />
              ) : (
                <Cancel color="error" />
              )}

            </div>

            <Divider sx={{ my: 3 }} />

            <h2>Description</h2>

            <p className={styles.description}>
              {news.description}
            </p>

            {news.imageUrl && (
              <>
                <Divider sx={{ my: 3 }} />

                <img
                  src={news.imageUrl}
                  alt={news.title}
                  className={styles.image}
                />
              </>
            )}

            {news.sourceUrl && (
              <>
                <Divider sx={{ my: 3 }} />

                <Button
                  variant="outlined"
                  href={news.sourceUrl}
                  target="_blank"
                >
                  View Original Source
                </Button>
              </>
            )}

            {/* Show Verify/Reject only for USER submitted news */}

            {news.status === "PENDING" &&
              news.uploadedBy !== "NewsData.io" && (

              <>
                <Divider sx={{ my: 3 }} />

                <div
                  style={{
                    display: "flex",
                    gap: "15px",
                  }}
                >

                  <Button
                    variant="contained"
                    color="success"
                    onClick={handleVerify}
                  >
                    Verify
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={handleReject}
                  >
                    Reject
                  </Button>

                </div>
              </>

            )}

          </CardContent>

        </Card>

      </main>

    </>
  );
}
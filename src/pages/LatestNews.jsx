import { useEffect, useMemo, useState } from "react";
import PublicNavbar from "../components/PublicNavbar";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";
import * as newsService from "../services/newsService";
import styles from "./LatestNews.module.css";

const categories = [
  "All",
  "Politics",
  "Technology",
  "Business",
  "Sports",
  "Health",
  "Entertainment",
  "Science",
  "Crime",
];

const LatestNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await newsService.getAllNews();

      const data = response.data || response;

      setNews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchSearch =
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        category === "All" ||
        item.category?.toLowerCase() === category.toLowerCase();

      return matchSearch && matchCategory;
    });
  }, [news, search, category]);

  return (
    <>
      <PublicNavbar />

      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Latest Verified News</h1>

          <p>
            Browse AI-verified news collected from trusted sources worldwide.
          </p>

          <div className={styles.filters}>
            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className={styles.newsSection}>
        <div className={styles.container}>
          {loading ? (
            <div className={styles.loader}>
              Loading latest news...
            </div>
          ) : filteredNews.length === 0 ? (
            <div className={styles.empty}>
              No news found.
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredNews.map((item) => (
                <NewsCard
                  key={item.id || item._id}
                  news={item}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default LatestNews;
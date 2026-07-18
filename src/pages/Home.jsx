import { useEffect, useState } from "react";

import PublicNavbar from "../components/PublicNavbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

import * as newsService from "../services/newsService";

import styles from "./Home.module.css";

const Home = () => {
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLatestNews();
  }, []);

  const loadLatestNews = async () => {
    try {
      const response = await newsService.getAllNews();

      const news = response.data || response;

      setLatestNews(news.slice(0, 6));
    } catch (error) {
      console.error("Failed to fetch latest news", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PublicNavbar />

      <Hero />

      {/* Latest News */}

      <section className={styles.newsSection}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <span>Latest News</span>

            <h2>Verified News Updates</h2>

            <p>
              Stay informed with the latest verified news collected from trusted
              sources around the world.
            </p>
          </div>

          {loading ? (
            <div className={styles.loading}>
              Loading latest news...
            </div>
          ) : (
            <div className={styles.newsGrid}>
              {latestNews.map((news) => (
                <NewsCard
                  key={news.id || news._id}
                  news={news}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CategorySection />

      <HowItWorks />

      <Features />

      <Statistics />

      {/* CTA */}

      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Join the Fight Against Fake News</h2>

          <p>
            Help build a safer digital world by reading, sharing, and submitting
            verified news through TruthGrid.
          </p>

          <div className={styles.buttons}>
            <a href="/latest-news" className={styles.primary}>
              Explore News
            </a>

            <a href="/register" className={styles.secondary}>
              Get Started
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
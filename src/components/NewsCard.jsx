import { Link } from "react-router-dom";
import {
  CalendarDays,
  Globe,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import styles from "./NewsCard.module.css";

const NewsCard = ({ news }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={
            news.image ||
            "https://placehold.co/600x400/e2e8f0/475569?text=TruthGrid"
          }
          alt={news.title}
          className={styles.image}
        />

        <span className={styles.category}>
          {news.category || "General"}
        </span>

        {news.verified && (
          <span className={styles.verified}>
            <ShieldCheck size={15} />
            Verified
          </span>
        )}
      </div>

      <div className={styles.content}>
        <h3>{news.title}</h3>

        <p>
          {news.description?.length > 120
            ? news.description.substring(0, 120) + "..."
            : news.description}
        </p>

        <div className={styles.info}>
          <span>
            <CalendarDays size={16} />
            {news.publishedAt
              ? new Date(news.publishedAt).toLocaleDateString()
              : "Today"}
          </span>

          <span>
            <Globe size={16} />
            {news.region || "Global"}
          </span>
        </div>

        <Link
          to={`/news/${news.id || news._id}`}
          className={styles.readMore}
        >
          Read More
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
};

export default NewsCard;
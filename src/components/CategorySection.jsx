import {
  Landmark,
  Cpu,
  Trophy,
  Briefcase,
  HeartPulse,
  Film,
  FlaskConical,
  Globe2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import styles from "./CategorySection.module.css";

const categories = [
  {
    title: "Politics",
    icon: <Landmark size={40} />,
    color: "#2563eb",
    description: "Government, elections and policies",
  },
  {
    title: "Technology",
    icon: <Cpu size={40} />,
    color: "#8b5cf6",
    description: "AI, gadgets and innovation",
  },
  {
    title: "Sports",
    icon: <Trophy size={40} />,
    color: "#16a34a",
    description: "Latest sports and tournaments",
  },
  {
    title: "Business",
    icon: <Briefcase size={40} />,
    color: "#ea580c",
    description: "Markets, startups and finance",
  },
  {
    title: "Health",
    icon: <HeartPulse size={40} />,
    color: "#dc2626",
    description: "Healthcare and medical updates",
  },
  {
    title: "Entertainment",
    icon: <Film size={40} />,
    color: "#db2777",
    description: "Movies, music and celebrities",
  },
  {
    title: "Science",
    icon: <FlaskConical size={40} />,
    color: "#0891b2",
    description: "Research and discoveries",
  },
  {
    title: "World",
    icon: <Globe2 size={40} />,
    color: "#0f766e",
    description: "International news coverage",
  },
];

const CategorySection = () => {

  const navigate = useNavigate();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>Browse Categories</span>

          <h2>Explore News by Category</h2>

          <p>
            Stay informed across different topics with AI-verified news from
            trusted sources.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((category) => (
            <div key={category.title} className={styles.card}>
              <div
                className={styles.icon}
                style={{ backgroundColor: category.color }}
              >
                {category.icon}
              </div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <button
                onClick={() =>
                  navigate(
                    `/latest-news?category=${category.title.toLowerCase()}`
                  )
                }
              >
                Explore →
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
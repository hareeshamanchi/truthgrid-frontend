import {
  BrainCircuit,
  ShieldCheck,
  Globe2,
  Newspaper,
  Users,
  BarChart3,
} from "lucide-react";
import styles from "./Features.module.css";

const features = [
  {
    icon: <BrainCircuit size={40} />,
    title: "AI-Powered Verification",
    description:
      "Advanced AI models analyze news articles to detect misinformation before publication.",
    color: "#2563EB",
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Human Fact Checking",
    description:
      "Experienced fact-checkers validate AI results to ensure maximum accuracy.",
    color: "#16A34A",
  },
  {
    icon: <Globe2 size={40} />,
    title: "Global Coverage",
    description:
      "Collect trusted news from reliable national and international sources.",
    color: "#0EA5E9",
  },
  {
    icon: <Newspaper size={40} />,
    title: "Real-Time Updates",
    description:
      "Automatically fetch the latest verified news from NewsData.io and trusted publishers.",
    color: "#F97316",
  },
  {
    icon: <Users size={40} />,
    title: "Community Driven",
    description:
      "Users can submit news articles for verification and contribute to a trusted ecosystem.",
    color: "#8B5CF6",
  },
  {
    icon: <BarChart3 size={40} />,
    title: "Analytics & Insights",
    description:
      "Monitor verification statistics, trends, and platform performance through dashboards.",
    color: "#DC2626",
  },
];

const Features = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>Features</span>

          <h2>Why Choose TruthGrid?</h2>

          <p>
            TruthGrid combines Artificial Intelligence, trusted news providers,
            and human expertise to fight misinformation.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.card}>
              <div
                className={styles.icon}
                style={{ background: feature.color }}
              >
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
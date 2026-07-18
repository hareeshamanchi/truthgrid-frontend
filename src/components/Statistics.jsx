import {
  Newspaper,
  ShieldCheck,
  Users,
  Globe2,
} from "lucide-react";
import styles from "./Statistics.module.css";

const statistics = [
  {
    icon: <Newspaper size={42} />,
    number: "12,500+",
    title: "Articles Verified",
    description: "News articles processed through TruthGrid",
    color: "#2563EB",
  },
  {
    icon: <ShieldCheck size={42} />,
    number: "98.7%",
    title: "Verification Accuracy",
    description: "AI + Human fact-checking precision",
    color: "#16A34A",
  },
  {
    icon: <Users size={42} />,
    number: "150+",
    title: "Fact Checkers",
    description: "Experts validating news every day",
    color: "#8B5CF6",
  },
  {
    icon: <Globe2 size={42} />,
    number: "75+",
    title: "Countries Covered",
    description: "Trusted news from around the world",
    color: "#EA580C",
  },
];

const Statistics = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>Platform Statistics</span>

          <h2>Trusted by Readers Worldwide</h2>

          <p>
            TruthGrid continuously verifies thousands of articles using
            Artificial Intelligence and professional fact checkers.
          </p>
        </div>

        <div className={styles.grid}>
          {statistics.map((item, index) => (
            <div className={styles.card} key={index}>
              <div
                className={styles.icon}
                style={{ background: item.color }}
              >
                {item.icon}
              </div>

              <h1>{item.number}</h1>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
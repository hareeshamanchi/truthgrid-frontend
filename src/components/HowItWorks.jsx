import {
  Upload,
  Bot,
  ShieldCheck,
  Newspaper,
} from "lucide-react";

import styles from "./HowItWorks.module.css";

const steps = [
  {
    icon: <Upload size={40} />,
    title: "Submit News",
    description:
      "Users or trusted sources submit news articles for verification.",
  },
  {
    icon: <Bot size={40} />,
    title: "AI Analysis",
    description:
      "Our AI analyzes the content for credibility and misinformation.",
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Fact Checking",
    description:
      "Human moderators review the AI results before approval.",
  },
  {
    icon: <Newspaper size={40} />,
    title: "Published",
    description:
      "Verified news is published for everyone to access with confidence.",
  },
];

const HowItWorks = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>How TruthGrid Works</h2>
          <p>
            A simple four-step process that combines Artificial Intelligence
            with human verification.
          </p>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{step.icon}</div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              {index !== steps.length - 1 && (
                <div className={styles.arrow}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
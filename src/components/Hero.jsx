import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Newspaper,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.left}>
          <span className={styles.badge}>
            <ShieldCheck size={18} />
            Trusted AI News Verification Platform
          </span>

          <h1>
            Fight <span>Fake News</span>
            <br />
            With AI & Human
            <br />
            Fact Checkers
          </h1>

          <p>
            TruthGrid helps users verify news using Artificial Intelligence,
            trusted news sources, and manual fact-checking to stop the spread
            of misinformation.
          </p>

          <div className={styles.buttons}>
            <Link to="/latest-news" className={styles.primary}>
              Explore News
              <ArrowRight size={18} />
            </Link>

            <Link to="/login" className={styles.secondary}>
              Submit News
            </Link>
          </div>

          <div className={styles.stats}>
            <div>
              <h2>1200+</h2>
              <span>Articles</span>
            </div>

            <div>
              <h2>98%</h2>
              <span>Accuracy</span>
            </div>

            <div>
              <h2>24/7</h2>
              <span>Monitoring</span>
            </div>
          </div>
        </div>

        {/* Right Illustration */}
        <div className={styles.right}>
          <div className={styles.card}>
            <BrainCircuit className={styles.iconBlue} size={45} />

            <h3>AI Verification</h3>

            <p>
              Artificial Intelligence analyzes articles and assists fact
              checkers in identifying misinformation quickly.
            </p>
          </div>

          <div className={styles.card}>
            <Newspaper className={styles.iconGreen} size={45} />

            <h3>Live News</h3>

            <p>
              Get verified news collected from trusted sources around the world.
            </p>
          </div>

          <div className={styles.card}>
            <ShieldCheck className={styles.iconPurple} size={45} />

            <h3>Trusted Sources</h3>

            <p>
              Every published article passes through verification before it is
              displayed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
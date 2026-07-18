import PublicNavbar from "../components/PublicNavbar";
import Footer from "../components/Footer";
import styles from "./About.module.css";

const About = () => {
  return (
    <>
      <PublicNavbar />

      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>About TruthGrid</h1>

          <p>
            Building trust in digital journalism through Artificial Intelligence
            and human fact-checking.
          </p>
        </div>
      </section>

      <section className={styles.about}>
        <div className={styles.container}>
          <div className={styles.card}>
            <h2>Our Mission</h2>

            <p>
              TruthGrid helps users identify trustworthy information by
              combining AI-powered analysis with manual verification from fact
              checkers.
            </p>
          </div>

          <div className={styles.card}>
            <h2>Our Vision</h2>

            <p>
              To reduce misinformation and create a platform where people can
              confidently access verified news from reliable sources.
            </p>
          </div>

          <div className={styles.card}>
            <h2>Technology Stack</h2>

            <ul>
              <li>React + Vite</li>
              <li>Spring Boot</li>
              <li>MongoDB</li>
              <li>MySQL</li>
              <li>JWT Authentication</li>
              <li>NewsData.io API</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h2>Verification Process</h2>

            <ol>
              <li>News Collection</li>
              <li>AI Analysis</li>
              <li>Fact Checker Review</li>
              <li>Verified Publication</li>
            </ol>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
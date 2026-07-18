import { Link } from "react-router-dom";
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import styles from "./Footer.module.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* Logo & About */}
        <div className={styles.section}>
          <div className={styles.logo}>
            <Shield size={28} />
            <h2>TruthGrid</h2>
          </div>

          <p>
            TruthGrid is an AI-powered fake news detection platform that helps
            users identify trusted news through AI verification and human
            fact-checking.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.section}>
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/latest-news">Latest News</Link>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>

            <li>
              <Link to="/login">Login</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.section}>
          <h3>Contact</h3>

          <div className={styles.contactItem}>
            <Mail size={18} />
            <span>support@truthgrid.com</span>
          </div>

          <div className={styles.contactItem}>
            <Phone size={18} />
            <span>+91 9876543210</span>
          </div>

          <div className={styles.contactItem}>
            <MapPin size={18} />
            <span>Andhra Pradesh, India</span>
          </div>
        </div>

        {/* Platform */}
        <div className={styles.section}>
          <h3>Platform</h3>

          <p>✔ AI News Verification</p>
          <p>✔ Human Fact Checking</p>
          <p>✔ Secure Authentication</p>
          <p>✔ Real-Time News</p>
        </div>

      </div>

      <div className={styles.bottom}>
        © {year} TruthGrid. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
import PublicNavbar from "../components/PublicNavbar";
import Footer from "../components/Footer";
import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <>
      <PublicNavbar />

      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Contact Us</h1>

          <p>
            We'd love to hear your feedback, suggestions, or questions about
            TruthGrid.
          </p>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.info}>

            <h2>Get in Touch</h2>

            <p>
              Feel free to contact us for any support, collaboration, or
              suggestions.
            </p>

            <div className={styles.details}>
              <div>
                <h4>Email</h4>
                <p>support@truthgrid.com</p>
              </div>

              <div>
                <h4>Phone</h4>
                <p>+91 9876543210</p>
              </div>

              <div>
                <h4>Location</h4>
                <p>Andhra Pradesh, India</p>
              </div>
            </div>

          </div>

          <div className={styles.formCard}>

            <h2>Send Message</h2>

            <form>

              <input
                type="text"
                placeholder="Full Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Contact() {
  return (
    <main className={styles.hero}>
      <div className={styles.content}>
        <h1>Contact Me</h1>

        <form action="/api/contact" method="POST">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <br /><br />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <br /><br />

          <textarea
            name="message"
            placeholder="Your Message"
            required
          />

          <br /><br />

          <button type="submit">
            Send Message
          </button>
        </form>

        <Link href="/" className={styles.button}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function About() {
  return (
    <main className={styles.hero}>
      <div className={styles.content}>
        <h1>About Me</h1>

        <h2>Batool Fatima</h2>

        <p>
          I am a Computer Engineering Technology student
          interested in web development and technology.
        </p>

        <h2>My Skills</h2>
        <p>HTML | CSS | JavaScript | React | Next.js</p>

        <h2>My Interests</h2>
        <p>Web Development, Software Development and Learning New Technologies.</p>

        <Link href="/" className={styles.button}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
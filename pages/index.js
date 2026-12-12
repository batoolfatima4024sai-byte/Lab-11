import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Batool Fatima | Portfolio</title>
        <meta name="description" content="My personal portfolio" />
      </Head>

      <nav className={styles.navbar}>
        <h2>Batool</h2>
        <div>          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.content}><img
  src="/images/profile.jpg"
  alt="Batool Fatima"
  className={styles.profile}
/>
          <p className={styles.greeting}>HELLO, I'M</p>
          <h1>Batool Fatima</h1>
          <h2>Computer Engineering Technology Student</h2>
          <p>
            I am a technology student interested in web development,
            software and creative ideas. Welcome to my portfolio.
          </p>
          <Link href="/projects" className={styles.button}>
            View My Projects
          </Link>
        </div>
      </main>
    </>
  );
}
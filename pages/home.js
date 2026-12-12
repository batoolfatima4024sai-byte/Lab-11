import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Batool Fatima | Portfolio</title>
        <meta
          name="description"
          content="Personal portfolio of Batool Fatima"
        />
      </Head>

      <nav className={styles.navbar}>
        <h2>Batool.</h2>

        <div>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.content}>
          <p className={styles.greeting}>HELLO, I'M</p>

          <h1>Batool Fatima</h1>

          <h2>Computer Engineering Technology Student</h2>

          <p>
            I am a technology student passionate about web development,
            software and creative ideas. I enjoy learning new technologies
            and building useful digital projects.
          </p>

          <Link href="/projects" className={styles.button}>
            Explore My Projects
          </Link>
        </div>
      </main>
    </>
  );
}
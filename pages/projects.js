import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Projects() {
  const projects = [
    {
      title: "Smart Expense Tracker",
      description:
        "A mobile application to manage income, expenses and budgets."
    },
    {
      title: "Find My Parking - Karachi",
      description:
        "A web application designed to help users find parking locations."
    },
    {
      title: "Personal Portfolio",
      description:
        "A personal website to showcase my skills and projects."
    }
  ];

  return (
    <main className={styles.hero}>
      <div className={styles.content}>
        <h1>My Projects</h1>

        {projects.map((project, index) => (
          <div key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </div>
        ))}

        <Link href="/" className={styles.button}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
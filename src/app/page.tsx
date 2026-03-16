"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setRoadmap(null);
    setError("");

    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate roadmap");
      }

      const data = await response.json();
      setRoadmap(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>Knowledge Navigator AI</h1>
        <p className={styles.subtitle}>
          Generate structured learning roadmaps for any topic.
        </p>
      </div>

      <div className={styles.searchContainer}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            className={styles.input}
            placeholder="What do you want to learn? (e.g., Quantum Computing, React.js)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          />
          <button 
            className={styles.button} 
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
          >
            {loading ? "Researching..." : "Generate Learning Roadmap"}
          </button>
        </div>
      </div>

      {error && (
        <div className={`${styles.section} glass-panel`} style={{ color: '#ef4444', textAlign: 'center' }}>
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Synthesizing knowledge from the web...</p>
        </div>
      )}

      {roadmap && !loading && (
        <div className={styles.results}>
          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Topic Overview</h2>
            <p className={styles.sectionContent}>{roadmap.overview}</p>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Key Concepts</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.keyConcepts.map((concept: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{concept}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Beginner Learning Path</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.beginnerPath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Intermediate Learning Path</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.intermediatePath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Advanced Learning Path</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.advancedPath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Best Learning Resources</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.resources.map((resource: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{resource}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <h2 className={styles.sectionTitle}>Practical Projects to Build</h2>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.projects.map((project: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{project}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}

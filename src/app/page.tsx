"use client";

import { useState, useEffect } from "react";
import { BookOpen, Lightbulb, Map, FileText, Wrench, Rocket, MonitorPlay, Layers } from "lucide-react";
import styles from "./page.module.css";

const loadingMessages = [
  "Researching topic...",
  "Analyzing concepts...",
  "Building learning roadmap...",
  "Synthesizing knowledge..."
];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDeepResearch, setIsDeepResearch] = useState(false);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [error, setError] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    } else {
      setMessageIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async (deepResearch = false) => {
    if (!topic.trim()) return;
    setLoading(true);
    setIsDeepResearch(deepResearch);
    setRoadmap(null);
    setError("");

    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, isDeepResearch: deepResearch }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate roadmap");
      }

      const data = await response.json();
      setRoadmap(data.result || data);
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
            onKeyDown={(e) => e.key === "Enter" && handleGenerate(false)}
            suppressHydrationWarning
          />
        </div>
        <div className={styles.buttonGroup} style={{ marginTop: '1rem' }}>
          <button 
            className={`${styles.button} ${styles.btnStandard}`} 
            onClick={() => handleGenerate(false)}
            disabled={loading || !topic.trim()}
            suppressHydrationWarning
          >
            {loading && !isDeepResearch ? "Researching..." : "Generate Learning Roadmap"}
          </button>
          <button 
            className={`${styles.button} ${styles.deepResearchButton} ${isDeepResearch && roadmap ? styles.active : ''}`} 
            onClick={() => handleGenerate(true)}
            disabled={loading || !topic.trim()}
            suppressHydrationWarning
          >
            {loading && isDeepResearch ? "Deep Researching..." : "Deep Research Mode"}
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
          <div className={styles.spinnerWrapper}>
            <div className={styles.spinnerOrb}></div>
            <div className={styles.spinnerOrb2}></div>
            <div className={styles.spinnerOrb3}></div>
          </div>
          <p className={styles.loadingText}>{loadingMessages[messageIndex]}</p>
        </div>
      )}

      {roadmap && !loading && !roadmap.isDeepResearch && (
        <div className={styles.results}>
          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <BookOpen size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Topic Overview</h2>
            </div>
            <p className={styles.sectionContent}>{roadmap.overview}</p>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Lightbulb size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Key Concepts</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.keyConcepts.map((concept: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{concept}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Map size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Beginner Learning Path</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.beginnerPath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Layers size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Intermediate Learning Path</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.intermediatePath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Rocket size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Advanced Learning Path</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.advancedPath.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <FileText size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Best Learning Resources</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.resources.map((resource: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{resource}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Wrench size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Practical Projects to Build</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.projects.map((project: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{project}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {roadmap && !loading && roadmap.isDeepResearch && (
        <div className={styles.results}>
          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <BookOpen size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Topic Overview</h2>
            </div>
            <p className={styles.sectionContent}>{roadmap.overview}</p>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Layers size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Subtopic Breakdown</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.subtopics?.map((item: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Lightbulb size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Key Concepts</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.keyConcepts?.map((concept: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{concept}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Map size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Learning Path</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.learningPath?.map((step: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{step}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <FileText size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Important Research Papers</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.researchPapers?.map((paper: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{paper}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Wrench size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Tools and Frameworks</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.tools?.map((tool: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{tool}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <MonitorPlay size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Real-World Applications</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.applications?.map((app: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{app}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.section} glass-panel`}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Rocket size={24} />
              </div>
              <h2 className={styles.sectionTitle}>Projects to Build</h2>
            </div>
            <ul className={`${styles.list} ${styles.sectionContent}`}>
              {roadmap.projects?.map((project: string, idx: number) => (
                <li key={idx} className={styles.listItem}>{project}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}

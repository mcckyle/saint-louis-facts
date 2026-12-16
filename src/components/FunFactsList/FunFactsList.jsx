//Filename: FunFactsList.jsx
//Author: Kyle McColgan
//Date: 16 December 2026
//Description: This file contains the facts list for the Saint Louis Facts React project.

import { motion, useReducedMotion } from "motion/react";
import { facts as defaultFacts } from "../../data/facts";
import "./FunFactsList.css";

function FunFactsList({ facts = defaultFacts })
{
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="facts"
      className="fun-facts section"
      aria-labelledby="facts-heading"
    >
      <div className="section-content" data-testid="facts-container">
        <header className="facts-header">
          <p className="section-eyebrow">Local history and culture</p>
          <h2 id="facts-heading" className="fun-facts-heading">
              Fascinating Facts About{" "}
              <span className="highlight">Saint&nbsp;Louis</span>
          </h2>
          <p className="facts-intro">
            A closer look at the places and stories that make this
            city remarkable.
          </p>
        </header>

        <ul
          className="fact-list"
          aria-label="Saint Louis historical and cultural facts"
        >
          {facts.map((fact, index) => (
            <motion.li
              key={fact.title ?? index}
              className="fact-card surface-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.04,
                ease: "easeOut",
              }}
              viewport={{ once: true, margin: "-48px" }}
            >
              <div className="fact-copy">
                <span className="fact-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="fact-card-title">{fact.title}</h3>
                <p className="fact-card-description">{fact.description}</p>
              </div>
              {fact.sources?.length > 0 && (
                <footer className="fact-sources">
                  <span className="sources-label">Explore sources</span>
                  <div className="sources-links">
                    {fact.sources.map((source, sourceIndex) => (
                      <a
                        key={source.url ?? sourceIndex}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="source-link"
                      >
                        {source.name}
                      </a>
                    ))}
                </div>
              </footer>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FunFactsList;

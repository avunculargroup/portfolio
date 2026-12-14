"use client";

import styles from "./signposts.module.css";

/*
 * A map for the visitor who won't type a question. Each row names something a
 * hiring manager might be assessing, says where the evidence lives, and asks
 * the agent for it — so the rows double as suggested prompts.
 *
 * Every `query` is covered by a retrieval eval in scripts/eval.ts; re-check
 * there before changing one (same rule as AskConsole's examples).
 *
 * Rows lead with product and delivery, then the build, to match the hero.
 */
const SIGNPOSTS = [
  {
    topic: "Working between business and engineers",
    where:
      "Agile developers on one side, university clients expecting waterfall on the other.",
    query:
      "How does Chris work between engineers and non-technical stakeholders?",
  },
  {
    topic: "Product ownership",
    where:
      "Led the FlexiDirect build at VTAC, then owned it from discovery and pricing to release.",
    query: "What did Chris own at VTAC?",
    link: {
      href: "/flexidirect",
      label: "FlexiDirect case study",
    },
  },
  {
    topic: "Deciding what to build",
    where:
      "Prioritisation calls at VTAC, and where AI does and doesn't go in business-mono.",
    query: "How does Chris decide what to build?",
  },
  {
    topic: "Agents, workflows and human approval",
    where:
      "Started with a coordinator agent. Most of it now runs as workflows, and anything that leaves the business waits for a person.",
    query: "Why did business-mono move from a coordinator agent to workflows?",
    link: {
      href: "https://github.com/avunculargroup/business-mono",
      label: "Architecture overview in the repo",
    },
  },
  {
    topic: "Code written in a team",
    where: "Two years of commits in a shared open-source codebase.",
    query: "What did Chris build at Beyond Essential Systems?",
    link: {
      href: "https://github.com/beyondessential/tupaia/commits?author=chris-pollard",
      label: "Tupaia commits, filterable by author",
    },
  },
] as const;

export function Signposts({
  onAsk,
  onReveal,
  activeQuery,
  disabled,
}: {
  onAsk: (question: string) => void;
  /** Scrolls back to the answer card without re-asking. */
  onReveal: () => void;
  /** The question currently in the answer card, if any. */
  activeQuery: string | null;
  /** Mirrors the console: no live agent, no ask buttons — links still work. */
  disabled: boolean;
}) {
  return (
    <div className={styles.wrap}>
      <p className={styles.heading}>Not sure what to ask?</p>
      <ul className={styles.list}>
        {SIGNPOSTS.map((signpost) => {
          /* The row whose answer is showing becomes a way back to it,
             rather than a button that would spend another request. */
          const active = activeQuery === signpost.query;
          return (
            <li key={signpost.topic} className={styles.row}>
              <p className={styles.topic}>{signpost.topic}</p>
              <div className={styles.detail}>
                <p className={styles.where}>{signpost.where}</p>
                <div className={styles.actions}>
                  {active ? (
                    <button
                      type="button"
                      className={`${styles.ask} ${styles.asked}`}
                      onClick={onReveal}
                    >
                      See the answer ↑
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.ask}
                      onClick={() => onAsk(signpost.query)}
                      disabled={disabled}
                    >
                      Ask the agent
                    </button>
                  )}
                  {"link" in signpost && signpost.link ? (
                    /* Off-site links open in a new tab and say so with ↗;
                       on-site pages open in place. */
                    signpost.link.href.startsWith("/") ? (
                      <a className={styles.link} href={signpost.link.href}>
                        {signpost.link.label}
                      </a>
                    ) : (
                      <a
                        className={styles.link}
                        href={signpost.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {signpost.link.label} ↗
                      </a>
                    )
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

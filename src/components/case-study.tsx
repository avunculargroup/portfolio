import Link from "next/link";
import styles from "./case-study.module.css";

const SOURCES = [
  "News",
  "Podcasts",
  "Market data",
  "Filings",
  "Papers",
] as const;

const DECISIONS = [
  {
    kicker: "Retrieval",
    title: "Hybrid search, not just vectors",
    body: "I didn't want the knowledge base guessing. It combines vector similarity, graph traversal, and full-text search, so each question gets the retrieval method suited to it, not a one-size-fits-all lookup.",
  },
  {
    kicker: "Control flow",
    title: "Pausing mid-thought, on purpose",
    body: "The requirements agent can stop mid-workflow to ask a clarifying question, then pick up right where it left off. Real work rarely happens in one uninterrupted pass, so I didn't build it that way.",
  },
  {
    kicker: "Safety",
    title: "Trust, earned in stages",
    body: "Actions graduate from human-confirmed, to batch-approved, to autonomous — but never all the way for the things that matter. Emails, published content and CRM writes stay in a human's hands.",
  },
  {
    kicker: "Governance",
    title: "A compliance agent that can't be talked out of it",
    body: "Every piece of advice-framed writing gets reviewed against the actual regulations, logs its verdict, and re-checks itself the moment the copy changes. No shortcuts.",
  },
] as const;

export function CaseStudy() {
  return (
    <section className="blk" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <p className="secEyebrow">The system on show</p>
        {/* Named by what it does, not by its repo slug — "business-mono"
            means nothing to a visitor, and the CV, LinkedIn Featured section
            and GitHub landing all lead with this phrasing. */}
        <h2 id="work-title" className="sectionTitle">
          Multi-agent operations platform — Bitcoin Treasury Solutions
        </h2>
        <p className={styles.subtitle}>business-mono</p>
        {/* The problem comes before the architecture, deliberately.
            Architecture proves the system can be built; it doesn't prove the
            judgement about what to build, which is the thing an interface
            role hires for (spec-broadening S5). */}
        <p className="lead">
          The problem: a two-person company with a real compliance obligation,
          and more to keep track of than two people can hold. News, podcasts,
          market data, filings and research to follow, and content to write
          from all of it.
        </p>
        <p className="lead">
          So the design question was which steps needed a model at all, and
          which decisions could safely leave a human&rsquo;s hands. Facts are
          saved in code before any model narrates them, most jobs run as
          structured workflows, anything that leaves the business waits for a
          person to approve it, and advice-framed writing goes to a compliance
          reviewer that can&rsquo;t approve anything itself.
        </p>
        <p className="lead">
          Plainly: it&rsquo;s the software behind a small business&rsquo;s
          research and content. It runs every day, mostly for internal work,
          and a client app is in development. The business happens to be a
          bitcoin one; nothing about the system depends on that.
        </p>
        <p className="lead">
          It started as a hub-and-spoke design, with one coordinator agent,
          Simon, routing work to specialists. In practice most of it now runs
          as structured workflows, because for most jobs a workflow was more
          reliable and easier to reason about. I designed and built it, and I
          answer for the decisions below.
        </p>
        <p className={styles.repoLine}>
          The repository is public, so none of this has to be taken on trust.
        </p>
        <a
          className={styles.repoLink}
          href="https://github.com/avunculargroup/business-mono"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/avunculargroup/business-mono ↗
        </a>

        <div
          className={styles.arch}
          role="img"
          aria-label="Architecture: sources (news, podcasts, market data, filings and papers) feed scheduled workflows, which store everything in a knowledge base on Supabase Postgres with pgvector. Content workflows draw on the knowledge base, and anything that leaves the business waits for human approval before it goes out."
        >
          <span className={styles.archTier}>Sources</span>
          <div className={styles.archPills}>
            {SOURCES.map((source) => (
              <span key={source} className={styles.archPill}>
                {source}
              </span>
            ))}
          </div>
          <span className={styles.archArrow} aria-hidden="true">
            ↓
          </span>
          <span className={styles.archPill}>Scheduled workflows</span>
          <span className={styles.archArrow} aria-hidden="true">
            ↓
          </span>
          <span className={styles.archTier}>
            Knowledge base — Supabase Postgres + pgvector
          </span>
          <span className={styles.archArrow} aria-hidden="true">
            ↓
          </span>
          <span className={styles.archPill}>Content workflows</span>
          <span className={styles.archArrow} aria-hidden="true">
            ↓
          </span>
          <span className={styles.archGate}>Human approval</span>
          <span className={styles.archArrow} aria-hidden="true">
            ↓
          </span>
          <span className={styles.archTier}>Out of the business</span>
        </div>

        <div className={styles.cards}>
          {DECISIONS.map((decision) => (
            <article key={decision.title} className={styles.card}>
              <p className={styles.kicker}>{decision.kicker}</p>
              <h3 className={styles.cardTitle}>{decision.title}</h3>
              <p className={styles.cardBody}>{decision.body}</p>
            </article>
          ))}
        </div>

        {/* Closes the section on the adoption argument rather than the
            architecture one: human-in-the-loop is a product judgement about
            whether the thing gets used, not only a safety pattern
            (spec-broadening S8). */}
        <p className={styles.coda}>
          This isn&rsquo;t only an engineering pattern. Systems people
          don&rsquo;t trust don&rsquo;t get used, and an AI system that gets
          quietly worked around has failed no matter how good the retrieval
          is. Keeping a human at the edge of every consequential decision is
          how adoption survives contact with the people who have to live with
          it.
        </p>

        <Link className={styles.moreLink} href="/case-studies">
          More case studies, including FlexiDirect at VTAC
        </Link>
      </div>
    </section>
  );
}

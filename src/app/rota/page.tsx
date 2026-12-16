import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/config";
import styles from "@/components/case-study-page.module.css";

/*
 * Rota case study. Copy approved by Chris on 14 Dec 2026, used word for word:
 * don't reword it or add sentences.
 *
 * It's a concept prototype on invented sample data, not tested with users.
 * Don't name any real company or customer here, and don't add results: the
 * times in the demo are scripted sample data.
 */

export const metadata: Metadata = {
  title: { absolute: `Rota prototype · ${SITE.name}` },
  description:
    "A concept prototype for filling open shifts: rules in code decide who's offered each shift, with a worker feed and a manager board, on invented sample data.",
  alternates: { canonical: "/rota" },
};

const DEMO_URL = "https://rota.chrispollard.com.au";

const FACTS = [
  "Built in December 2026",
  "Sample data: 3 sites, 12 workers, 20 shifts",
  "Not yet tested with workers or managers",
] as const;

type Section = { heading: string; paragraphs: readonly string[] };

const BEFORE_DEMO: readonly Section[] = [
  {
    heading: "The problem",
    paragraphs: [
      "When a shift opens at short notice, offers often go out to people who can't take it. Some are unavailable, some aren't qualified, some are already working. Workers learn to ignore the offers, and managers end up filling the gap by phone.",
      "I haven't researched this with customers. It's based on public sources, like an app review from a worker who was offered shifts on days they'd marked unavailable, then phoned to ask why they'd declined.",
    ],
  },
  {
    heading: "What I built",
    paragraphs: [
      "A working prototype that shows a worker's phone and a roster manager's board side by side. Each worker sees only the shifts they can take, and each offer has one reason in plain words, like “You're free Thursday”.",
      "The manager's board puts at-risk shifts first. It shows how many people have seen each offer and groups the reasons people declined. If nobody in the team takes a shift, the manager can offer it to the marketplace in one step.",
      "A scripted scenario plays a 6 am sick call through to a filled shift. It goes a step at a time, with Next and Back, and Start over begins it again.",
    ],
  },
];

const AFTER_DEMO: readonly Section[] = [
  {
    heading: "The rules",
    paragraphs: [
      "Six rules decide who sees a shift: not marked unavailable, no clash with another shift, a current qualification, approval for the site, staying under weekly hours with a minimum break, and not having declined it already.",
      "Each rule is a small function in code with its own tests. No AI decides who's eligible. These decisions touch pay, hours and compliance, so they need to be right every time and easy to explain.",
    ],
  },
  {
    heading: "How I built it",
    paragraphs: [
      "I wrote the PRD and an implementation spec first, then built it with Claude Code, one ticket at a time. I checked each step against the spec and the tests.",
    ],
  },
  {
    heading: "What I haven't tested",
    paragraphs: [
      "Everything here rests on assumptions. I haven't spoken to workers or managers about it yet.",
      "I designed it for large text and screen readers, and automated accessibility checks run in its tests. But nobody who relies on those tools has tried it. The names, sites, pay and times are all invented.",
    ],
  },
  {
    heading: "What I'd do next",
    paragraphs: [
      "I'd talk to a handful of workers and roster managers about the last shift they filled or missed. Then I'd get baselines for fill rate and time to fill, so it's clear what better looks like. After that, I'd test the reason line and the feed with real users before deciding whether any of it is worth building properly.",
    ],
  },
];

/* Each uses a control that exists in the live demo. Check the Rota app
   before renaming any button here. */
const STORIES = [
  {
    title: "Fill a sick call (manager).",
    body: "Press Play the 6 am sick call. Mei's 7 am shift opens under At risk, goes out to the people who can take it, and moves to Filled. Press Next to move on, or Back to go back. It stops twice for you: once to accept on Priya's phone, and once to offer a shift to the marketplace.",
  },
  {
    title: "See why an offer fits (worker).",
    body: "Press See the worker's phone. Read the reason line on each of Priya's offers, then open \u201cNot shown to you\u201d to see which shifts were hidden, and why.",
  },
  {
    title: "Accept, then change your mind (worker).",
    body: "Press Start over, tap Accept on an offer, then Undo before the 10 seconds run out.",
  },
  {
    title: "Decline with a reason (worker).",
    body: "Decline a shift and pick \u201cAlready busy\u201d. The app offers to mark that time unavailable, and the manager's card adds the reason to its count.",
  },
  {
    title: "Lose the race (worker).",
    body: "Press Start over, then Someone else takes a shift first. Priya sees \u201cJust filled by someone else\u201d, not an error.",
  },
  {
    title: "Rescue an at-risk shift (manager).",
    body: "On the at-risk card, open \u201cWhy weren't others offered?\u201d, then press Offer to marketplace. Switch Viewing as to Noor A. to see the offer arrive.",
  },
] as const;

const DOCUMENTS = [
  {
    label: "PRD (PDF, 6 pages)",
    description:
      "The product requirements: problem, goals, user stories, requirements and risks.",
    href: "/case-studies/rota/rota-prd.pdf",
  },
  {
    label: "Walkthrough slides (PDF, 15 slides)",
    description: "The slides I'd use to take a product team through the idea.",
    href: "/case-studies/rota/rota-walkthrough.pdf",
  },
] as const;

function Sections({ sections }: { sections: readonly Section[] }) {
  return sections.map((section) => (
    <section key={section.heading} className={styles.section}>
      <h2 className={styles.sectionHeading}>{section.heading}</h2>
      {section.paragraphs.map((para) => (
        <p key={para} className={styles.body}>
          {para}
        </p>
      ))}
    </section>
  ));
}

export default function RotaPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <article className="wrap">
          <div className={styles.column}>
            <p className="secEyebrow">Prototype</p>
            <h1 className={styles.title}>
              Rota: filling open shifts without the phone tree
            </h1>
            <p className={styles.meta}>
              Concept prototype · December 2026 · Sample aged-care data
            </p>

            <ul className={styles.facts} aria-label="At a glance">
              {FACTS.map((fact) => (
                <li key={fact} className={styles.fact}>
                  {fact}
                </li>
              ))}
            </ul>

            <Sections sections={BEFORE_DEMO} />
          </div>

          <section className={styles.demo} aria-label="Live demo">
            <Image
              className={styles.shot}
              src="/case-studies/rota/rota-demo.webp"
              alt="The Rota demo: the manager's board and a worker's phone side by side, with sample shifts."
              width={1920}
              height={1200}
              sizes="(min-width: 1200px) 1128px, 100vw"
            />
            <a
              className={styles.demoLink}
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the live demo (rota.chrispollard.com.au) ↗
            </a>
            <p className={styles.note}>
              Works best on a laptop. On a phone you&rsquo;ll see the
              worker&rsquo;s phone, with a small card showing what the manager
              sees.
            </p>
          </section>

          <div className={styles.column}>
            <section className={styles.section} aria-labelledby="stories-title">
              <h2 id="stories-title" className={styles.sectionHeading}>
                Stories to try
              </h2>
              <p className={styles.body}>
                Each one takes a minute or so. Press Start over between
                stories.
              </p>
              <ol className={styles.stories}>
                {STORIES.map((story) => (
                  <li key={story.title} className={styles.story}>
                    <strong>{story.title}</strong> {story.body}
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section} aria-labelledby="docs-title">
              <h2 id="docs-title" className={styles.sectionHeading}>
                Documents
              </h2>
              <ul className={styles.docs}>
                {DOCUMENTS.map((doc) => (
                  <li key={doc.href} className={styles.doc}>
                    <a className={styles.docLink} href={doc.href}>
                      {doc.label}
                    </a>
                    <p className={styles.docDesc}>{doc.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <Sections sections={AFTER_DEMO} />

            <ul className={styles.next}>
              <li>
                <Link className={styles.nextLink} href="/case-studies">
                  All case studies
                </Link>
              </li>
              <li>
                <Link className={styles.nextLink} href="/#ask">
                  Ask the agent about Rota
                </Link>
              </li>
              <li>
                <Link className={styles.nextLink} href="/cv">
                  CV
                </Link>
              </li>
            </ul>
          </div>
        </article>
      </main>
    </>
  );
}

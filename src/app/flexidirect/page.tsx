import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/config";
import styles from "@/components/case-study-page.module.css";

/*
 * FlexiDirect case study. The body copy is Chris's approved draft (11 Dec
 * 2026), used word for word: don't reword it or add sentences.
 *
 * Revenue is "six-figure" on purpose. VTAC hasn't agreed to publish the exact
 * figure, so it must not appear here, in metadata, or in the corpus.
 */

export const metadata: Metadata = {
  title: { absolute: `FlexiDirect case study · ${SITE.name}` },
  description:
    "How I led the build of FlexiDirect at VTAC and then owned it as a product, from launch in 2016 to four institutions and six-figure annual revenue.",
  alternates: { canonical: "/flexidirect" },
};

const FACTS = [
  "Launched 2016",
  "Four institutions by March 2020, including the University of Melbourne",
  "Six-figure annual revenue by 2019",
] as const;

const SECTIONS = [
  {
    heading: "The problem",
    paragraphs: [
      "VTAC ran the main application round for Victorian universities, mostly for students finishing high school. Every other kind of application went straight to each university, through its own system. Most of those were CRM or marketing tools. They weren't built for admissions work like handling course preferences or collecting a student's academic record.",
    ],
  },
  {
    heading: "My role",
    paragraphs: [
      "I was in a project role at La Trobe when VTAC's director, who had an admissions background, offered me a permanent project manager job. The brief was simple: get this built. I led the build with developers, testers and UX designers, and ran user acceptance testing myself. Once it was live, I owned it as product manager, from discovery with providers and the pricing model through to the roadmap and each release.",
    ],
  },
  {
    heading: "The hard part",
    paragraphs: [
      "FlexiDirect had to be built inside two existing systems that barely talked to each other. One handled admissions. The other published course information for the main round and ran on a yearly cycle. The teams behind them were just as separate. The new product wasn't VTAC's core income, so the publishing team had little reason to change how they worked for it.",
      "No single moment won them over. It took persistence. I kept explaining what the product was for, and showed how some of the work would improve the existing system too. I also made mistakes. We moved quickly, and a few times we shipped small interface changes without telling everyone affected. People were rightly upset. Each time, the fix was to sit down and talk it through.",
    ],
  },
  {
    heading: "What came of it",
    paragraphs: [
      "By the time I left in March 2020, four institutions were using FlexiDirect, including the University of Melbourne. They were among the largest in Victoria. FlexiDirect went from no revenue at launch in 2016 to a six-figure annual revenue line by 2019, my last full year there.",
    ],
  },
  {
    heading: "What I'd do differently",
    paragraphs: [
      "I'd agree from the start how changes get communicated, so speed doesn't come at the cost of trust.",
    ],
  },
] as const;

export default function FlexiDirectPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <article className="wrap">
          <div className={styles.column}>
            <p className="secEyebrow">Case study</p>
            <h1 className={styles.title}>
              FlexiDirect: direct applications for Victorian universities
            </h1>
            <p className={styles.meta}>
              VTAC · 2016 to 2020 · Led the build, then owned it as product
              manager
            </p>

            <ul className={styles.facts} aria-label="At a glance">
              {FACTS.map((fact) => (
                <li key={fact} className={styles.fact}>
                  {fact}
                </li>
              ))}
            </ul>

            {SECTIONS.map((section) => (
              <section key={section.heading} className={styles.section}>
                <h2 className={styles.sectionHeading}>{section.heading}</h2>
                {section.paragraphs.map((para) => (
                  <p key={para} className={styles.body}>
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <ul className={styles.next}>
              <li>
                <Link className={styles.nextLink} href="/case-studies">
                  All case studies
                </Link>
              </li>
              <li>
                <Link className={styles.nextLink} href="/#ask">
                  Ask the agent about FlexiDirect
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

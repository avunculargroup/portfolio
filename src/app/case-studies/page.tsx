import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/config";
import styles from "@/components/case-study-page.module.css";

export const metadata: Metadata = {
  title: { absolute: `Case studies · ${SITE.name}` },
  description: "Products I've built and led, and a recent prototype.",
  alternates: { canonical: "/case-studies" },
};

/* One card per case study. */
const CASE_STUDIES = [
  {
    kicker: "Product ownership",
    title: "FlexiDirect at VTAC",
    body: "How I got a direct applications product built inside two systems that barely talked to each other, and what it earned.",
    href: "/flexidirect",
    linkLabel: "Read the case study",
  },
  {
    kicker: "AI in production",
    title: "business-mono",
    body: "The multi-agent operations platform behind a small bitcoin education business.",
    href: "/#work",
    linkLabel: "See it on the home page",
  },
  {
    kicker: "Prototype",
    title: "Rota: open shifts",
    body: "A working prototype that shows each worker only the shifts they can take, and why.",
    href: "/rota",
    linkLabel: "Read the case study",
  },
] as const;

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <div className="wrap">
          <p className="secEyebrow">Case studies</p>
          <h1 className={styles.title}>What I&rsquo;ve built and led</h1>
          <p className="lead">
            A product I owned, a system I built and a recent prototype, with
            the decisions behind them.
          </p>

          <ul className={styles.cards}>
            {CASE_STUDIES.map((study) => (
              <li key={study.href} className={styles.card}>
                <p className={styles.kicker}>{study.kicker}</p>
                <h2 className={styles.cardTitle}>{study.title}</h2>
                <p className={styles.cardBody}>{study.body}</p>
                <Link
                  className={styles.cardLink}
                  href={study.href}
                  aria-label={`${study.linkLabel}: ${study.title}`}
                >
                  {study.linkLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}

import styles from "./pull-quote.module.css";

export function PullQuote() {
  return (
    <section className={styles.band}>
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.quote}>
          Six years running projects and products, then five writing the code
          myself. I can usually follow both conversations and help the two
          sides land on the same thing.
        </p>
        <p className={styles.coda}>
          Could be useful if your stakeholders and your engineers aren&rsquo;t
          quite talking to each other yet.
        </p>
      </div>
    </section>
  );
}

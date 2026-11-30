import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Welcome.module.css";

/**
 * The grey panel revealed by the first scroll: an introduction to the
 * gurdwara for visitors who may never have been inside one, followed by
 * the questions newcomers most often ask.
 */
export default function Welcome() {
  const { heading, intro, paragraphs, faq } = site.welcome;
  const group = site.groupVisits;

  return (
    <>
      <section className={styles.section}>
        <div className="container">
          <span className={`eyebrow ${styles.eyebrow}`}>Sat Sri Akal</span>
          <h2 className={styles.heading}>{heading}</h2>

          <p className={styles.intro}>{intro}</p>

          <div className={styles.body}>
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="/contact" className="btn btn--gold">
              Plan your visit
            </Link>
            <Link href="/about" className="btn btn--on-dark">
              About the gurdwara
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className="container">
          <div className={styles.faqHead}>
            <span className="eyebrow">First time here?</span>
            <h2>Questions people usually ask</h2>
            <p>
              If anything else would help you feel at ease before visiting,
              please <Link href="/contact">get in touch</Link> &mdash; no
              question is too basic.
            </p>
          </div>

          <div className={styles.faqGrid}>
            {faq.map((item) => (
              <div key={item.q} className={styles.item}>
                <h3 className={styles.question}>{item.q}</h3>
                <p className={styles.answer}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.group}>
        <div className="container">
          <div className={styles.groupInner}>
            <div>
              <span className="eyebrow">Schools &amp; groups</span>
              <h2>{group.heading}</h2>
              <p>{group.intro}</p>
              <p className={styles.notice}>{group.notice}</p>
              <Link href="/contact" className="btn btn--primary">
                Arrange a group visit
              </Link>
            </div>
            <ul className={styles.points}>
              {group.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

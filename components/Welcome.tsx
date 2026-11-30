import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Welcome.module.css";

/**
 * "Welcome to the Gurdwara" — the first thing revealed by scrolling past
 * the video. Introduces the gurdwara to visitors who have never been
 * inside one, beside a photograph.
 */
export default function Welcome() {
  const { heading, intro, paragraphs, image, imageAlt } = site.welcome;

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div>
          <span className="eyebrow">Sat Sri Akal</span>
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
            <Link href="/about" className="btn btn--outline">
              About us
            </Link>
          </div>
        </div>

        <figure className={styles.figure}>
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              width={800}
              height={1000}
              className={styles.image}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span>
                A photograph of the gurdwara goes here &mdash; set{" "}
                <code>welcome.image</code> in <code>content/site.ts</code>.
              </span>
            </div>
          )}
        </figure>
      </div>
    </section>
  );
}

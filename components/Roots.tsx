import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Roots.module.css";

/** A short history teaser that links through to the About page. */
export default function Roots() {
  const { heading, body, image, imageAlt, ctaLabel, ctaHref } = site.roots;

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <figure className={styles.figure}>
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              width={900}
              height={675}
              className={styles.image}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span>
                An archive photograph goes here &mdash; set{" "}
                <code>roots.image</code> in <code>content/site.ts</code>.
              </span>
            </div>
          )}
        </figure>

        <div>
          <span className="eyebrow">Our history</span>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.body}>{body}</p>
          <div className={styles.actions}>
            <Link href={ctaHref} className="btn btn--outline">
              {ctaLabel} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type Props = {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  title: string;
  /** Short introductory sentence beneath the title. */
  lead?: ReactNode;
};

/** The banner at the top of every interior page. */
export default function PageHero({ eyebrow, title, lead }: Props) {
  return (
    <section className={styles.hero}>
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={styles.lead}>{lead}</p>}
      </div>
    </section>
  );
}

import styles from "./CardGrid.module.css";

type Card = {
  /** Large label, e.g. a Five Ks name. Optional. */
  name?: string;
  title: string;
  body: string;
};

type Props = {
  id?: string;
  heading: string;
  intro?: string;
  items: readonly Card[];
  /** Footnote beneath the grid, shown with an information icon. */
  note?: string;
  /** Filled cards rather than the outlined default. */
  variant?: "outlined" | "filled";
  /** Columns on wide screens. 3 wraps five cards as three then two. */
  columns?: 3 | 4;
  subtle?: boolean;
};

/**
 * The two card rows in the design — the Five Ks and the courtesies
 * expected before visiting — share a layout, so they share a component.
 */
export default function CardGrid({
  id,
  heading,
  intro,
  items,
  note,
  variant = "outlined",
  columns = 4,
  subtle = false,
}: Props) {
  return (
    <section
      id={id}
      className={`${styles.section} ${subtle ? "section--subtle" : ""}`}
    >
      <div className="container">
        <div className={styles.head}>
          <h2>{heading}</h2>
          {intro && <p>{intro}</p>}
        </div>

        <div className={`${styles.grid} ${columns === 3 ? styles.grid3 : styles.grid4}`}>
          {items.map((item) => (
            <article
              key={`${item.name ?? ""}-${item.title}`}
              className={`${styles.card} ${variant === "filled" ? styles.cardFilled : ""}`}
            >
              {item.name && <h3 className={styles.name}>{item.name}</h3>}
              <p className={styles.title}>{item.title}</p>
              <p className={styles.body}>{item.body}</p>
            </article>
          ))}
        </div>

        {note && (
          <div className={styles.note}>
            <svg
              className={styles.icon}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm1-11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-2 3a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0v-4Z"
                clipRule="evenodd"
              />
            </svg>
            <p>{note}</p>
          </div>
        )}
      </div>
    </section>
  );
}

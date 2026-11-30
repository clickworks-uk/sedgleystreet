import { site } from "@/content/site";
import styles from "./VirtualTour.module.css";

/**
 * A walkthrough of the building — a Google Street View / Maps embed or
 * a Matterport tour. Shows a placeholder until one is configured.
 */
export default function VirtualTour() {
  const { heading, intro, embedUrl } = site.virtualTour;

  return (
    <section className={styles.section} id="virtual-tour">
      <div className="container">
        <div className={styles.head}>
          <h2>{heading}</h2>
          {intro && <p>{intro}</p>}
        </div>

        <div className={styles.frame}>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={`Virtual tour of ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className={styles.placeholder}>
              <span>
                The tour appears here once an embed URL is added to{" "}
                <code>virtualTour.embedUrl</code> in{" "}
                <code>content/site.ts</code>.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

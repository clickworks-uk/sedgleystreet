import { site } from "@/content/site";
import styles from "./VideoBand.module.css";

/**
 * The black, full-width video band that opens the home page.
 *
 * Renders an embed if one is configured, a self-hosted file if one is,
 * and otherwise a titled placeholder so the band still reads as
 * intended before the video exists.
 */
export default function VideoBand() {
  const { embedUrl, fileUrl, posterUrl, title } = site.video;

  if (embedUrl) {
    return (
      <section className={styles.band} aria-label={title}>
        <div className={styles.frame}>
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
    );
  }

  if (fileUrl) {
    return (
      <section className={styles.band} aria-label={title}>
        <div className={styles.frame}>
          {/* Muted and inline so mobile browsers permit autoplay; a
              visible control bar keeps it operable by keyboard. */}
          <video
            controls
            muted
            playsInline
            preload="metadata"
            poster={posterUrl || undefined}
          >
            <source src={fileUrl} />
            Your browser does not support embedded video.
          </video>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.band} aria-label={title}>
      <div className={styles.placeholder}>
        <h2 className={styles.placeholderTitle}>{title}</h2>
      </div>
    </section>
  );
}

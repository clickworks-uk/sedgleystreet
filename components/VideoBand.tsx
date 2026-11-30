import { site } from "@/content/site";
import styles from "./VideoBand.module.css";

/**
 * The hero video. Together with the header it fills exactly one screen,
 * so the welcome panel below is revealed on the first scroll.
 *
 * Takes an embed URL or a self-hosted file from `site.video`, and falls
 * back to a titled black panel until one is supplied.
 */
export default function VideoBand() {
  const { embedUrl, fileUrl, posterUrl, title, caption, subCaption } = site.video;
  const hasVideo = Boolean(embedUrl || fileUrl);

  return (
    <section className={styles.band} aria-label={title}>
      {embedUrl && (
        <div className={styles.media}>
          <div className={styles.iframeWrap}>
            <iframe
              src={embedUrl}
              title={title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {!embedUrl && fileUrl && (
        <div className={styles.media}>
          {/* Muted, looping and inline so mobile browsers allow autoplay.
              A hero video carries no information on its own, so it is
              marked decorative and given no controls. */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterUrl || undefined}
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src={fileUrl} />
          </video>
        </div>
      )}

      {!hasVideo && (
        <div className={styles.placeholder}>
          <h2 className={styles.placeholderTitle}>{title}</h2>
        </div>
      )}

      {hasVideo && caption && (
        <div className={styles.overlay}>
          <div className={styles.overlayInner}>
            <h1 className={styles.caption}>{caption}</h1>
            {subCaption && <p className={styles.subCaption}>{subCaption}</p>}
          </div>
        </div>
      )}

      <span className={styles.cue} aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}

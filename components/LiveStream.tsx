import { site } from "@/content/site";
import styles from "./LiveStream.module.css";

/**
 * The live stream from the gurdwara's YouTube channel.
 *
 * YouTube serves a channel's current broadcast from a fixed URL —
 * /embed/live_stream?channel=<id> — so this needs no updating between
 * broadcasts: it plays whatever is live, and shows YouTube's own
 * "offline" state when nothing is.
 */
export default function LiveStream() {
  const { channelId, channelUrl, offlineNote } = site.youtube;

  return (
    <section className={`section--subtle ${styles.section}`} id="live">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Watch</span>
          <h2>Live from the Darbar Sahib</h2>
          <p>
            Diwan is streamed live so that those who cannot attend in
            person &mdash; the housebound, the unwell, and sangat abroad
            &mdash; can still join.
          </p>
        </div>

        <div className={styles.player}>
          {channelId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/live_stream?channel=${encodeURIComponent(channelId)}`}
              title="Live stream from the gurdwara"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className={styles.placeholder}>
              <div className={styles.placeholderInner}>
                <h3 className={styles.placeholderTitle}>Live stream</h3>
                <p>
                  The player appears here once the YouTube channel ID is
                  added to <code>content/site.ts</code>.
                </p>
              </div>
            </div>
          )}
        </div>

        {offlineNote && <p className={styles.note}>{offlineNote}</p>}

        {channelUrl && (
          <div className={styles.actions}>
            <a
              className="btn btn--primary"
              href={channelUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Visit our YouTube channel
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

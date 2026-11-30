import { site, formattedAddress } from "@/content/site";
import styles from "./ContactForm.module.css";

/**
 * The enquiry form from the design.
 *
 * Sending is NOT yet connected to an email provider, so the fields are
 * disabled and the working ways to get in touch are shown instead. A
 * form that silently swallowed messages would be worse than no form.
 *
 * To switch it on: connect Resend (or another provider), set
 * RESEND_API_KEY and CONTACT_TO_EMAIL, then delete `enabled = false`
 * below and make this a client component posting to /api/contact.
 */
const enabled = false;

export default function ContactForm() {
  const phone = site.phone.startsWith("TODO") ? "" : site.phone;
  const email = site.email.startsWith("TODO") ? "" : site.email;

  return (
    <section className={`section--subtle ${styles.section}`} id="contact">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Get in touch</span>
          <h2>Send us a message</h2>
          <p>
            Questions about visiting, arranging a programme, or bringing a
            group &mdash; whatever it is, we are glad to hear from you.
          </p>
        </div>

        <div className={styles.card}>
          {!enabled && (
            <div className={styles.notice}>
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
              <div>
                <p>
                  <strong>This form is not switched on yet.</strong> Messages
                  sent through it would not reach anyone, so it is disabled
                  until email delivery is connected.
                </p>
                <p>
                  In the meantime, please{" "}
                  {phone ? (
                    <>
                      call <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
                    </>
                  ) : (
                    "telephone the gurdwara"
                  )}
                  {email ? (
                    <>
                      {" "}
                      or email <a href={`mailto:${email}`}>{email}</a>
                    </>
                  ) : null}
                  . You can also visit us at {formattedAddress()}.
                </p>
              </div>
            </div>
          )}

          <form action="/api/contact" method="post">
            {/* Spam trap: real people never fill a field they cannot see. */}
            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <div className={`${styles.row} ${styles.rowSplit}`}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Your name
                </label>
                <input
                  className={styles.input}
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={!enabled}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Email address
                </label>
                <input
                  className={styles.input}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={!enabled}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="subject">
                Subject
              </label>
              <input
                className={styles.input}
                id="subject"
                name="subject"
                type="text"
                required
                disabled={!enabled}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="message">
                Message
              </label>
              <textarea
                className={styles.textarea}
                id="message"
                name="message"
                required
                disabled={!enabled}
              />
            </div>

            <div className={styles.actions}>
              <button
                type="submit"
                className={`btn btn--primary ${!enabled ? styles.btnDisabled : ""}`}
                disabled={!enabled}
              >
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

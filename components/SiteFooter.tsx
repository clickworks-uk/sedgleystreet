import Link from "next/link";
import { site } from "@/content/site";
import { navLinks } from "./nav";
import styles from "./SiteFooter.module.css";

const socialLabels: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  whatsapp: "WhatsApp",
};

export default function SiteFooter() {
  // Only render social links that have actually been filled in.
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.heading}>{site.name}</h2>
          <div className={styles.body}>
            <p>{site.langar.summary}</p>
          </div>
        </div>

        <div>
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.list}>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Find us</h2>
          <address className={styles.address}>
            <p>
              {site.address.line1}
              {site.address.line2 && <><br />{site.address.line2}</>}
              <br />
              {site.address.city}
              <br />
              {site.address.postcode}
            </p>
            <p>
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className={styles.link}>
                {site.phone}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className={styles.link}>
                {site.email}
              </a>
            </p>
          </address>

          {socials.length > 0 && (
            <ul className={styles.list}>
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} className={styles.link} rel="noopener noreferrer" target="_blank">
                    {socialLabels[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>Registered charity {site.charityNumber}</span>
        </div>
      </div>
    </footer>
  );
}

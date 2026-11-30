"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { navLinks } from "./nav";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile panel whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Dial the gurdwara directly where a number is known; otherwise send
  // people to the contact page rather than to a broken tel: link.
  const phone = site.phone.startsWith("TODO") ? "" : site.phone;
  const talkHref = phone ? `tel:${phone.replace(/\s+/g, "")}` : "/contact";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={styles.header}>
      <div className={styles.band}>
        <div className={`container ${styles.bar}`}>
          <Link href="/" className={styles.brand} aria-label={`${site.name} — home`}>
            <Image
              src="/images/logo.webp"
              alt={site.name}
              width={778}
              height={855}
              className={styles.logo}
              priority
            />
          </Link>

          <div className={styles.right}>
            <a href={talkHref} className={styles.talk}>
              <svg
                className={styles.talkIcon}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2.5 3.5A1.5 1.5 0 0 1 4 2h1.9a1.5 1.5 0 0 1 1.44 1.08l.7 2.4a1.5 1.5 0 0 1-.4 1.5l-1 .97a11.6 11.6 0 0 0 4.41 4.41l.97-1a1.5 1.5 0 0 1 1.5-.4l2.4.7A1.5 1.5 0 0 1 18 13.1V15a1.5 1.5 0 0 1-1.5 1.5h-.5A13.5 13.5 0 0 1 2.5 4v-.5Z" />
              </svg>
              Talk to us
            </a>

            <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.bars} aria-hidden="true">
              <span /><span /><span />
            </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>

          <nav
            id="primary-navigation"
            aria-label="Primary"
            className={`${styles.nav} ${open ? styles.navOpen : ""}`}
          >
            <ul className={styles.navList}>
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`${styles.navLink} ${isActive(href) ? styles.navLinkActive : ""}`}
                    aria-current={isActive(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

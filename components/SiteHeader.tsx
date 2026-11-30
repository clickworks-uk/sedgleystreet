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

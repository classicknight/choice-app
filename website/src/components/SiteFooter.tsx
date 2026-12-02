import Link from "next/link";
import Image from "next/image";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <span className={styles.brand}>
            <span className={styles.brandIcon}>
              <Image src="/choice-heart-arrow.png" alt="" width={42} height={42} />
            </span>
            Choice
          </span>
          <p className={styles.copy}>One person · one story. Weniger Auswahl, mehr Bedeutung.</p>
        </div>

        <nav className={styles.nav} aria-label="Rechtliches">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/agb">AGB</Link>
          <Link href="/rechtliches">Rechtliches</Link>
          <a href="mailto:kontakt@autovisa.de?subject=Choice%20Support">Support</a>
        </nav>
      </div>
    </footer>
  );
}

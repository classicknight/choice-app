import Image from "next/image";
import { SiteFooter } from "../components/SiteFooter";
import styles from "./page.module.css";

const phases = [
  {
    number: "01",
    day: "Tag eins",
    title: "Eine Person. Ein echter Anfang.",
    body:
      "Um 09:00 wird euer Match sichtbar. Bis 21:00 gehört die Aufmerksamkeit genau einer Person – ohne Feed, ohne Konkurrenz daneben.",
    meta: "09:00 – 21:00",
  },
  {
    number: "02",
    day: "Tag zwei",
    title: "Mehr Tiefe, wenn ihr möchtet.",
    body:
      "Eine gemeinsame Fragerunde wird freigeschaltet. Sie ist freiwillig und kann euch helfen, Haltung statt nur Smalltalk kennenzulernen. Der Chat bleibt offen.",
    meta: "freiwillige Choice-Runde",
  },
  {
    number: "03",
    day: "Tag drei",
    title: "Euer Raum bleibt offen.",
    body:
      "Kein künstliches Finale und kein erzwungener nächster Schritt. Ihr entscheidet selbst, was aus dieser Begegnung wird.",
    meta: "ihr entscheidet",
  },
];

const values = [
  {
    number: "01",
    title: "Keine endlose Auswahl",
    body: "Choice zeigt dir nicht hundert Profile. Die App schafft Raum für eine Person, statt immer noch eine bessere Möglichkeit anzudeuten.",
  },
  {
    number: "02",
    title: "Keine künstliche Eile",
    body: "Klare Zeiten geben Orientierung. Danach bleibt genug Ruhe, um herauszufinden, ob ihr wirklich weiterschreiben möchtet.",
  },
  {
    number: "03",
    title: "Keine Pflicht zu spielen",
    body: "Fragen und Impulse sind ein Angebot. Sie sollen Nähe erleichtern, nicht aus einer Begegnung eine Aufgabe machen.",
  },
];

const faqs = [
  {
    question: "Warum zeigt Choice nur eine Person?",
    answer:
      "Weil echte Aufmerksamkeit schwer entsteht, wenn parallel zehn weitere Möglichkeiten offen sind. Choice reduziert bewusst die Auswahl – nicht deine Freiheit.",
  },
  {
    question: "Muss ich die Choice-Runde spielen?",
    answer:
      "Nein. Ab Tag zwei wird die Runde als freiwilliger Gesprächsimpuls freigeschaltet. Ihr könnt sie spielen oder einfach normal weiterschreiben.",
  },
  {
    question: "Was passiert am dritten Tag?",
    answer:
      "Der gemeinsame Raum bleibt offen. Choice zwingt euch weder zu einer Entscheidung noch zu einer weiteren Phase. Wie es weitergeht, liegt bei euch.",
  },
  {
    question: "Wie geht Choice mit Sicherheit um?",
    answer:
      "Profile können gemeldet und blockiert werden. Meldungen werden mit dem relevanten Kontext geprüft; blockierte Personen werden nicht erneut miteinander vorgeschlagen.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 39.2C18.6 34.1 8 27.1 8 17.4 8 11.9 12.2 8 17.2 8c3.1 0 5.5 1.6 6.8 4 1.3-2.4 3.7-4 6.8-4 5 0 9.2 3.9 9.2 9.4 0 9.7-10.6 16.7-16 21.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label="Choice Startseite">
            <span className={styles.brandIcon}>
              <Image src="/choice-heart-arrow.png" alt="" width={48} height={48} priority />
            </span>
            <span className={styles.brandName}>Choice</span>
          </a>

          <nav className={styles.nav} aria-label="Hauptnavigation">
            <a href="#idee">Die Idee</a>
            <a href="#ablauf">So funktioniert’s</a>
            <a href="#sicherheit">Sicherheit</a>
          </nav>

          <a className={styles.headerCta} href="mailto:kontakt@autovisa.de?subject=Choice%20Testzugang">
            Testzugang
            <ArrowIcon />
          </a>
        </div>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>One person · one story</p>
            <h1 className={styles.heroTitle}>
              Dating darf sich nach <em>einer Person</em> anfühlen.
            </h1>
            <p className={styles.heroLead}>
              Choice ersetzt endloses Swipen durch eine Begegnung mit Richtung. Eine Person, ein gemeinsamer Raum und genug Zeit, um wirklich hinzusehen.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#ablauf">
                Choice entdecken
                <ArrowIcon />
              </a>
              <a className={styles.textButton} href="#idee">
                Warum nur eine Person?
              </a>
            </div>

            <div className={styles.heroNotes} aria-label="Choice in Kürze">
              <span>Ein Match</span>
              <span>Freigabe um 09:00</span>
              <span>Drei ruhige Schritte</span>
            </div>
          </div>

          <div className={styles.heroVisual} aria-label="Vorschau der Choice App">
            <div className={styles.visualHalo} aria-hidden="true" />
            <div className={styles.visualCard}>
              <div className={styles.visualTopline}>
                <span>Heute bei Choice</span>
                <span>09:00</span>
              </div>

              <div className={styles.logoStage}>
                <Image
                  src="/choice-heart-arrow.png"
                  alt="Das Choice Herz-Pfeil-Logo"
                  fill
                  priority
                  sizes="(max-width: 760px) 74vw, 430px"
                  className={styles.logoImage}
                />
              </div>

              <div className={styles.matchNotice}>
                <span className={styles.matchCheck}>✓</span>
                <div>
                  <span className={styles.matchLabel}>Match gefunden</span>
                  <strong>Morgen beginnt eure Geschichte.</strong>
                </div>
              </div>
            </div>

            <div className={styles.floatingNote}>
              <span>Für dich vorgemerkt</span>
              <strong>01</strong>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.manifesto} id="idee">
        <div className={styles.sectionInner}>
          <p className={styles.sectionEyebrow}>Die Idee</p>
          <div className={styles.manifestoGrid}>
            <h2>Nicht mehr Matches. Mehr Bedeutung.</h2>
            <div className={styles.manifestoCopy}>
              <p>
                Die meisten Dating-Apps fragen: Wie viele Menschen könnten dir gefallen? Choice fragt: Was passiert, wenn du einer Begegnung wirklich Raum gibst?
              </p>
              <p>
                Deshalb gibt es keinen Feed, kein Sammeln von Likes und keinen Wettbewerb um Aufmerksamkeit. Nur eine klare Möglichkeit – und die Freiheit, selbst zu entscheiden.
              </p>
            </div>
          </div>

          <div className={styles.valueGrid}>
            {values.map((value) => (
              <article className={styles.valueCard} key={value.number}>
                <span className={styles.valueNumber}>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.flow} id="ablauf">
        <div className={styles.sectionInner}>
          <div className={styles.flowIntro}>
            <div>
              <p className={styles.sectionEyebrow}>So funktioniert’s</p>
              <h2>Drei Tage. Kein künstliches Finale.</h2>
            </div>
            <p>
              Choice gibt eurer Begegnung einen Anfang und sanfte Impulse. Alles Weitere bleibt bei euch.
            </p>
          </div>

          <div className={styles.phaseList}>
            {phases.map((phase, index) => (
              <article className={`${styles.phaseCard} ${index === 2 ? styles.phaseCardHeart : ""}`} key={phase.number}>
                <div className={styles.phaseIndex}>
                  <span>{phase.day}</span>
                  <strong>{phase.number}</strong>
                </div>
                <div className={styles.phaseContent}>
                  <span className={styles.phaseMeta}>{phase.meta}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </div>
                {index === 2 ? (
                  <span className={styles.phaseHeart} aria-hidden="true">
                    <HeartIcon />
                  </span>
                ) : (
                  <span className={styles.phaseLine} aria-hidden="true" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.productStory}>
        <div className={styles.sectionInner}>
          <div className={styles.storyCard}>
            <div className={styles.storyCopy}>
              <p className={styles.sectionEyebrow}>Weniger App. Mehr Begegnung.</p>
              <h2>Choice will nicht, dass du bleibst. Choice will, dass etwas beginnt.</h2>
              <p>
                Erfolg bedeutet für uns nicht mehr Bildschirmzeit. Erfolg bedeutet, dass aus einer unbekannten Person ein echtes Gespräch werden kann.
              </p>
              <a href="mailto:kontakt@autovisa.de?subject=Choice%20Testzugang" className={styles.storyLink}>
                Testzugang anfragen
                <ArrowIcon />
              </a>
            </div>

            <div className={styles.storyNumbers} aria-label="Choice Prinzipien">
              <div>
                <strong>01</strong>
                <span>Person zur selben Zeit</span>
              </div>
              <div>
                <strong>09</strong>
                <span>Uhr gemeinsame Freigabe</span>
              </div>
              <div>
                <strong>00</strong>
                <span>Swipes, Feeds oder Ranglisten</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.safety} id="sicherheit">
        <div className={styles.sectionInner}>
          <div className={styles.safetyGrid}>
            <div className={styles.safetyTitle}>
              <p className={styles.sectionEyebrow}>Sicherheit</p>
              <h2>Nähe braucht klare Grenzen.</h2>
            </div>
            <div className={styles.safetyItems}>
              <article>
                <span>01</span>
                <div>
                  <h3>Melden mit Kontext</h3>
                  <p>Relevante Match- und Chatdaten helfen dabei, Meldungen nachvollziehbar zu prüfen.</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Sofort blockieren</h3>
                  <p>Eine Blockierung beendet das Match und verhindert eine erneute Zusammenführung.</p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>Direkter Support</h3>
                  <p>Fragen und Einsprüche erreichen uns direkt unter kontakt@autovisa.de.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.sectionInner}>
          <div className={styles.faqGrid}>
            <div className={styles.faqTitle}>
              <p className={styles.sectionEyebrow}>Fragen</p>
              <h2>Was du über Choice wissen solltest.</h2>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.finalCtaInner}>
          <div className={styles.finalLogo}>
            <Image src="/choice-heart-arrow.png" alt="" fill sizes="220px" className={styles.logoImage} />
          </div>
          <p className={styles.sectionEyebrow}>Choice befindet sich in der Testphase</p>
          <h2>Vielleicht braucht es nicht mehr Auswahl. Vielleicht braucht es eine echte Chance.</h2>
          <a className={styles.primaryButton} href="mailto:kontakt@autovisa.de?subject=Choice%20Testzugang">
            Testzugang anfragen
            <ArrowIcon />
          </a>
        </div>
      </section>

      <div className={styles.footerWrap}>
        <SiteFooter />
      </div>
    </main>
  );
}

import { Fragment } from "react";
import fs from "node:fs";
import path from "node:path";
import Mark, { Rich } from "@/components/Mark";
import Nav from "@/components/Nav";
import InView from "@/components/InView";
import Gallery from "@/components/Gallery";
import Sketch from "@/components/Sketch";
import ContactForm from "@/components/ContactForm";
import ResumeViewer from "@/components/ResumeViewer";
import {
  profile,
  links,
  about,
  education,
  quickFacts,
  experience,
  projects,
  skills,
  achievements,
} from "@/data/portfolio";

/** Uses public/photo.(jpg|jpeg|png|webp) if present. */
function findPhoto(): string | null {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `photo.${ext}`))) return `/photo.${ext}`;
  }
  return null;
}

function Section({
  id,
  num,
  title,
  note,
  wide = false,
  children,
}: {
  id: string;
  num: string;
  title: string;
  note?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`sec${wide ? " sec-wide" : ""}`}>
      <div className="sec-num" aria-hidden="true">
        {num}
      </div>
      <div className="sec-body">
        <h2 className="sec-title">
          <Mark kind="underline">{title}</Mark>
        </h2>
        {wide && note && <p className="inline-note">{note}</p>}
        {children}
      </div>
      {wide ? null : note ? (
        <aside className="margin-note" aria-hidden="true">
          {note}
        </aside>
      ) : (
        <div />
      )}
    </section>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle-arrow ${className}`} viewBox="0 0 120 60" aria-hidden="true">
      <path d="M4 50 C 30 10, 70 4, 108 22" pathLength={1} />
      <path d="M96 10 L 110 23 L 92 30" pathLength={1} />
    </svg>
  );
}

export default function Page() {
  const photo = findPhoto();
  const year = new Date().getFullYear();

  return (
    <>
      <Nav name={profile.name} />
      <InView />

      <main id="top" className="sheet">
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <div className="hero-text">
            <p className="hero-kicker mono">{profile.location} · B.Tech CSE &apos;28</p>
            <h1 className="hero-name">
              <Mark kind="underline" delay={300}>
                {profile.name}
              </Mark>
            </h1>
            <p className="hand hero-hand">
              <Arrow className="mark-anim" />
              {profile.tagline}
            </p>
            <ul className="hero-wins" aria-label="Highlights">
              <li>
                <a className="win-stamp big" href="#achievements">
                  <span className="win-star" aria-hidden="true">★</span>
                  <span>
                    <b>National Winner</b>
                    <small>Smart India Hackathon 2025</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="win-stamp" href="#about">
                  <span>
                    <b>CGPA {education.cgpa} / 10</b>
                    <small>B.Tech CSE · IIIT Nagpur</small>
                  </span>
                </a>
              </li>
            </ul>
            <div className="hero-actions">
              <a className="ink-btn" href="#projects">
                see my work
              </a>
              <a className="ink-btn ghost" href={profile.resume} target="_blank" rel="noreferrer">
                resume ↗
              </a>
              <a className="text-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <figure className="polaroid">
              <span className="tape" aria-hidden="true" />
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={`Photo of ${profile.name}`} fetchPriority="high" />
              ) : (
                <div className="polaroid-empty" aria-label="Photo placeholder">
                  <span>VS</span>
                </div>
              )}
              <figcaption className="hand">{profile.photoCaption}</figcaption>
            </figure>
            <div className="hero-sticky" aria-label={profile.status}>
              <span className="tape" aria-hidden="true" />
              <span className="hand">{profile.status}</span>
              <span className="tick" aria-hidden="true">
                ✓
              </span>
            </div>
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <Section id="about" num="01" title="About" note="the short version →">
          <div className="about">
            <div className="about-text reveal">
              {about.map((para, i) => (
                <p key={i} className={i === 0 ? "about-lead" : ""}>
                  <Rich text={para} />
                </p>
              ))}
            </div>
            <aside className="facts reveal" aria-label="Quick facts">
              <span className="tape" aria-hidden="true" />
              <div className="hand facts-title">quick facts</div>
              <dl>
                <dt>studying</dt>
                <dd>
                  B.Tech CSE, IIIT Nagpur
                  <span className="muted fact-sub">{education.years}</span>
                </dd>
                <dt>CGPA</dt>
                <dd>
                  <Mark kind="circle" delay={400}>
                    <strong>{education.cgpa}</strong>
                  </Mark>{" "}
                  / 10
                  <span className="muted fact-sub">{education.cgpaNote}</span>
                </dd>
                {quickFacts.map((f) => (
                  <Fragment key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </Fragment>
                ))}
              </dl>
            </aside>
          </div>
        </Section>

        {/* ---------- EXPERIENCE ---------- */}
        <Section id="experience" num="02" title="Experience" note="shipped to real users" wide>
          {experience.map((job) => (
            <article key={job.company} className="job reveal">
              <div className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <div className="job-company">
                    {job.company}
                    {job.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-link">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
                <div className="job-side">
                  <div className="job-dates mono">{job.dates}</div>
                  {job.lor && (
                    <a className="lor-tag" href={job.lor} target="_blank" rel="noreferrer">
                      <span className="tape" aria-hidden="true" />
                      <span className="hand">Letter of recommendation ↗</span>
                    </a>
                  )}
                </div>
              </div>
              <p className="job-summary">{job.summary}</p>
              <div className="job-body">
                <div>
                  <ul className="job-points">
                    {job.points.map((pt) => (
                      <li key={pt}>
                        <Rich text={pt} />
                      </li>
                    ))}
                  </ul>
                  <div className="job-stack mono">{job.stack.join(" · ")}</div>
                </div>
                <div className="media job-media" style={{ "--tilt": "1.5deg" } as React.CSSProperties}>
                  <span className="tape" aria-hidden="true" />
                  <Gallery shots={job.shots} label="Bharat Teck League" />
                </div>
              </div>
            </article>
          ))}
        </Section>

        {/* ---------- PROJECTS ---------- */}
        <Section id="projects" num="03" title="Projects" note="click a picture to see more ↓" wide>
          <div className="projects">
            {projects.map((p, i) => (
              <div key={p.name} className="project-wrap">
              <article className={`project reveal${i % 2 ? " flip" : ""}`}>
                <div className="media" style={{ "--tilt": `${i % 2 ? 1.2 : -1.2}deg` } as React.CSSProperties}>
                  <span className="tape" aria-hidden="true" />
                  {p.shots ? (
                    <Gallery shots={p.shots} label={p.name} lead={p.sketch ? <Sketch kind={p.sketch} /> : undefined} />
                  ) : p.sketch ? (
                    <Sketch kind={p.sketch} />
                  ) : null}
                  <div className={`media-note note-${p.noteColor}`}>
                    <span className="hand">{p.note}</span>
                  </div>
                </div>
                <div className="project-text">
                  <div className="project-meta">
                    <span className="mono project-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="stamp mono">{p.status}</span>
                  </div>
                  <h3 className="project-name">{p.name}</h3>
                  <div className="project-kind">{p.kind}</div>
                  <p className="project-blurb">
                    <Rich text={p.blurb} />
                  </p>
                  {p.oneLiner && <p className="hand project-oneliner">→ {p.oneLiner}</p>}
                  <ul className="project-points">
                    {p.points.map((pt) => (
                      <li key={pt}>
                        <Rich text={pt} />
                      </li>
                    ))}
                  </ul>
                  <ul className="project-stack" aria-label="Tech stack">
                    {p.stack.map((s) => (
                      <li key={s} className="mono">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="project-links">
                    {p.live && (
                      <a className="ink-btn small" href={p.live} target="_blank" rel="noreferrer">
                        live ↗
                      </a>
                    )}
                    {p.github && (
                      <a className="ink-btn small ghost" href={p.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
              </div>
            ))}
          </div>
          <p className="more">
            More on{" "}
            <a className="text-link" href={links[0].href} target="_blank" rel="noreferrer">
              github.com/{links[0].handle} ↗
            </a>
          </p>
        </Section>

        {/* ---------- SKILLS ---------- */}
        <Section id="skills" num="04" title="Skills" note="what I use day to day">
          <div className="skills">
            {skills.map((g, i) => (
              <div key={g.group} className="skill-group reveal" style={{ "--rd": `${i * 60}ms` } as React.CSSProperties}>
                <div className="hand skill-label">{g.group}</div>
                <ul>
                  {g.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- ACHIEVEMENTS ---------- */}
        <Section id="achievements" num="05" title="Achievements & hackathons" note="the big ones ↓">
          <ol className="wins">
            {achievements.map((a) => (
              <li key={a.event} className={`win reveal${a.big ? " big" : ""}`}>
                <span className="win-star" aria-hidden="true">
                  {a.big ? "★" : "☆"}
                </span>
                <div>
                  <div className="win-result">
                    {a.big ? (
                      <Mark kind="circle" delay={200}>
                        {a.result}
                      </Mark>
                    ) : (
                      a.result
                    )}
                  </div>
                  <div className="win-event">{a.event}</div>
                  <div className="muted win-detail">
                    {a.detail}
                    {a.project && (
                      <>
                        {" "}
                        <a className="text-link" href="#projects">
                          see {a.project} ↑
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- RESUME ---------- */}
        <Section id="resume" num="06" title="Resume" note="one page, I promise" wide>
          <div className="clipboard reveal">
            <div className="clip" aria-hidden="true" />
            <ResumeViewer src={profile.resume} />
          </div>
          <div className="resume-actions">
            <a className="ink-btn" href={profile.resume} download="Vedant_Sahu_Resume.pdf">
              download ↓
            </a>
            <a className="ink-btn ghost" href={profile.resume} target="_blank" rel="noreferrer">
              open in new tab ↗
            </a>
          </div>
        </Section>

        {/* ---------- CONTACT ---------- */}
        <Section id="contact" num="07" title="Contact" note="I usually reply within a day">
          <p className="contact-lead reveal">
            Hiring for an SDE role, or want to talk about a project? Write to me.
          </p>
          <div className="contact">
            <ul className="contact-list reveal">
              <li>
                <span className="hand">email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="hand">phone</span>
                <a href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a>
              </li>
              {links.map((l) => (
                <li key={l.label}>
                  <span className="hand">{l.label.toLowerCase()}</span>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.handle} ↗
                  </a>
                </li>
              ))}
            </ul>
            <div className="reveal">
              <ContactForm email={profile.email} />
            </div>
          </div>
        </Section>

        <footer className="foot">
          <span className="hand">thanks for reading this far ✎</span>
          <span className="mono muted">
            © {year} {profile.name} · built with Next.js
          </span>
        </footer>
      </main>
    </>
  );
}

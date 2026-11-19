import { useMemo, useState, type ReactNode } from "react";
import Button from "../components/Button";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { academicCalendar, calendarSource, comingSoon, eLibraryUrl, importantLinks, orientations } from "../data/resources";
import { levelOf, levels, onlineClasses, timetable, timetableTitle, type Level, type TimetableEntry } from "../data/timetable";
import { outlineFor, outlines } from "../data/outlines";
import type { Navigate } from "../types";

/** Short one-line names for the hub cards, so every card lines up. */
const cardLabel: Record<string, string> = { timetable: "Timetable", orientations: "Orientations", calendar: "Calendar", courses: "Courses" };

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

const hour = (h: number) => `${h > 12 ? h - 12 : h}${h >= 12 ? "pm" : "am"}`;
const range = (e: TimetableEntry) => `${hour(e.start)} - ${hour(e.end)}`;

/** The level a student picked is remembered in this browser, so they only choose once. */
const loadLevel = (): Level => {
  try {
    const saved = localStorage.getItem("cess-level");
    if (saved && (levels as readonly string[]).includes(saved)) return saved as Level;
  } catch {
    /* storage unavailable: fall back to 100 */
  }
  return "100";
};

function LevelPicker({ level, onChange }: { level: Level; onChange: (level: Level) => void }) {
  return (
    <div className="level-picker" role="group" aria-label="Choose your level">
      {levels.map((l) => (
        <button key={l} type="button" className={l === level ? "active" : ""} aria-pressed={l === level} onClick={() => onChange(l)}>
          {l} Level
        </button>
      ))}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
    </svg>
  );
}

/** Small drawn icons for the cards, in the same style as the rest of the site: solid green with a yellow accent. */
const G = "var(--green)";
const Y = "var(--yellow)";
const cardIcons: Record<string, ReactNode> = {
  timetable: (
    <>
      <circle cx="24" cy="24" r="17" fill={G} />
      <path d="M24 13v11l8 5" stroke={Y} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  "e-library": (
    <>
      <path d="M7 11c6-2 12-1 17 3v24c-5-4-11-5-17-3Z" fill={G} />
      <path d="M41 11c-6-2-12-1-17 3v24c5-4 11-5 17-3Z" fill={G} opacity=".82" />
      <path d="M12 19c3-.8 6-.4 9 1M12 25c3-.8 6-.4 9 1" stroke={Y} strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </>
  ),
  orientations: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="7" fill={G} />
      <path d="M20 17.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L21.5 16.64a1 1 0 0 0-1.5.86Z" fill={Y} />
    </>
  ),
  calendar: (
    <>
      <rect x="6" y="9" width="36" height="33" rx="6" fill={G} />
      <rect x="6" y="9" width="36" height="10" rx="5" fill={Y} />
      <path d="M15 5v8M33 5v8" stroke={G} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M14 27h5M22 27h5M30 27h5M14 34h5M22 34h5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  courses: (
    <>
      <rect x="8" y="5" width="32" height="38" rx="6" fill={G} />
      <path d="M15 16h18M15 24h18M15 32h11" stroke={Y} strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  links: (
    <>
      <path d="M21 27a8 8 0 0 0 11 0l6-6a8 8 0 0 0-11-11l-3 3" stroke={G} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M27 21a8 8 0 0 0-11 0l-6 6a8 8 0 0 0 11 11l3-3" stroke={Y} strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
  next: (
    <>
      <path d="M24 4l5.2 12.3L42 18l-9.7 8.4L35 39l-11-6.8L13 39l2.7-12.6L6 18l12.8-1.7Z" fill={G} />
      <circle cx="24" cy="23" r="5" fill={Y} />
    </>
  ),
};

export default function ResourcesPage({ onNavigate, view }: { onNavigate: Navigate; view: string | null }) {
  const [level, setLevelState] = useState<Level>(loadLevel);
  const [semester, setSemester] = useState<"first" | "second">("first");
  const [calSemester, setCalSemester] = useState<"first" | "second">("first");

  const setLevel = (l: Level) => {
    setLevelState(l);
    try {
      localStorage.setItem("cess-level", l);
    } catch {
      /* ignore */
    }
  };

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Africa/Lagos" });
  const mine = useMemo(() => timetable.filter((e) => levelOf(e.code) === level), [level]);
  /** Courses still waiting for an outline are hidden, except at 300 level, where none have been supplied yet. */
  const courses = useMemo(
    () =>
      [...new Set([...timetable.map((e) => e.code), ...outlines.map((o) => o.code)].filter((c) => levelOf(c) === level))]
        .filter((c) => level === "300" || (outlineFor(c)?.topics.length ?? 0) > 0)
        .sort(),
    [level],
  );
  const hasOnline = onlineClasses.filter((c) => levelOf(c.code) === level);

  const sections: { id: string; title: string; icon: string; content: () => ReactNode }[] = [
    {
      id: "timetable",
      title: "Lecture Timetable",
      icon: "timetable",
      content: () => (
        <>
          <SectionHeading title="Lecture Timetable" text={`${timetableTitle}. Pick your level to see your week.`} />
          <LevelPicker level={level} onChange={setLevel} />
          <div className="timetable">
            {days.map((day) => {
              const items = mine.filter((e) => e.day === day);
              return (
                <div className={`tt-day ${day === today ? "today" : ""}`} key={day}>
                  <h3>
                    {day}
                    {day === today && <span className="tt-today">Today</span>}
                  </h3>
                  {items.length === 0 && <p className="tt-empty">No classes</p>}
                  {items.map((e) => (
                    <div className="tt-class" key={`${e.code}-${e.start}-${e.venue}`}>
                      <strong>{e.code}</strong>
                      <span className="tt-time">{range(e)}</span>
                      <span className="tt-venue">{e.venue}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          {hasOnline.length > 0 && <p className="tt-note">Online: {hasOnline.map((c) => `${c.code}, ${c.time}`).join("; ")}.</p>}
          <p className="tt-note">This follows the department's published timetable. If the department announces a change of time or venue, its announcement takes priority.</p>
        </>
      ),
    },
    {
      id: "e-library",
      title: "E-Library",
      icon: "e-library",
      content: () => (
        <div className="elibrary">
          <div className="elibrary-icon" aria-hidden="true">
            <Icon name="book" size={44} />
          </div>
          <div>
            <h2>The CESS E-Library</h2>
            <p>Course materials, notes and past questions, all in one Google Drive. Free for every student, with no sign-up.</p>
          </div>
          <a className="btn btn-primary" href={eLibraryUrl} target="_blank" rel="noreferrer">
            Open the E-Library <Icon name="external" size={17} />
          </a>
        </div>
      ),
    },
    {
      id: "orientations",
      title: "Orientation Recordings",
      icon: "orientations",
      content: () => (
        <>
          <SectionHeading title="Orientation Recordings" text="Missed your level's online orientation? Watch it here, any time." />
          <div className="orientation-grid">
            {orientations.map(({ level: l, url }) => (
              <article className={`orientation-card ${l === level ? "mine" : ""}`} key={l}>
                <span className="orientation-play">
                  <PlayIcon />
                </span>
                <h3>{l} Level</h3>
                {url ? (
                  <a className="text-link" href={url} target="_blank" rel="noreferrer">
                    Watch recording <Icon name="arrow" size={16} />
                  </a>
                ) : (
                  <span className="soon-chip">Coming soon</span>
                )}
              </article>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "calendar",
      title: "Academic Calendar",
      icon: "calendar",
      content: () => (
        <>
          <SectionHeading title="Academic Calendar" text="Semester dates, exam periods and resumption for the 2026/2027 session." />
          <div className="courses-controls">
            <div className="semester-toggle" role="group" aria-label="Choose a semester">
              {(["first", "second"] as const).map((x) => (
                <button key={x} type="button" className={x === calSemester ? "active" : ""} aria-pressed={x === calSemester} onClick={() => setCalSemester(x)}>
                  {x === "first" ? "First semester" : "Second semester"}
                </button>
              ))}
            </div>
          </div>
          <div className="calendar-list">
            {academicCalendar[calSemester].map((c) => (
              <div key={c.label}>
                <strong>{c.label}</strong>
                <span>{c.date}</span>
              </div>
            ))}
          </div>
          <p className="calendar-note">University of Lagos, 2026/2027 session. {calendarSource}.</p>
        </>
      ),
    },
    {
      id: "courses",
      title: "Courses and Outlines",
      icon: "courses",
      content: () => (
        <>
          <SectionHeading title="Courses and Outlines" text="Tap a course to read its outline. Outlines for courses marked coming soon will be added." />
          <div className="courses-controls">
            <LevelPicker level={level} onChange={setLevel} />
            <div className="semester-toggle" role="group" aria-label="Choose a semester">
              {(["first", "second"] as const).map((s) => (
                <button key={s} type="button" className={s === semester ? "active" : ""} aria-pressed={s === semester} onClick={() => setSemester(s)}>
                  {s === "first" ? "First semester" : "Second semester"}
                </button>
              ))}
            </div>
          </div>
          {semester === "first" ? (
            <div className="course-grid">
              {courses.map((code) => {
                const o = outlineFor(code);
                if (!o || o.topics.length === 0)
                  return (
                    <div className="course-card" key={code}>
                      <strong>{code}</strong>
                      {o?.title && <span className="course-title">{o.title}</span>}
                      <span className="soon-chip">Outline coming soon</span>
                      {o?.materials && (
                        <p className="outline-links">
                          <a href={o.materials} target="_blank" rel="noopener noreferrer">
                            Class slides and materials
                          </a>
                        </p>
                      )}
                    </div>
                  );
                return (
                  <details className="course-card has-outline" key={code}>
                    <summary>
                      <strong>{code}</strong>
                      {o.title && <span className="course-title">{o.title}</span>}
                      <span className="course-more">View outline</span>
                    </summary>
                    <div className="course-outline">
                      {o.lecturers && <p className="outline-meta">{o.lecturers}</p>}
                      {(o.materials || o.videos) && (
                        <p className="outline-links">
                          {o.materials && (
                            <a href={o.materials} target="_blank" rel="noopener noreferrer">
                              Class slides and materials
                            </a>
                          )}
                          {o.videos && (
                            <a href={o.videos} target="_blank" rel="noopener noreferrer">
                              Videos
                            </a>
                          )}
                        </p>
                      )}
                      <h4>What it covers</h4>
                      <ul>
                        {o.topics.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      {o.texts && (
                        <>
                          <h4>Recommended texts</h4>
                          <ul>
                            {o.texts.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {o.grading && (
                        <>
                          <h4>Graded by</h4>
                          <p className="outline-chips">
                            {o.grading.map((g) => (
                              <span key={g}>{g}</span>
                            ))}
                          </p>
                        </>
                      )}
                      {o.plan && (
                        <>
                          <h4>Study plan</h4>
                          <ul>
                            {o.plan.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                  </details>
                );
              })}
            </div>
          ) : (
            <div className="soon-card">
              <Icon name="book" size={34} />
              <div>
                <h3>Second semester is on its way</h3>
                <p>We will add the second semester courses and outlines once the timetable is out.</p>
              </div>
            </div>
          )}
        </>
      ),
    },
    {
      id: "links",
      title: "Important Links",
      icon: "links",
      content: () => (
        <>
          <SectionHeading title="Important Links" text="The official pages students look for most." />
          <div className="link-grid">
            {importantLinks.map((l) => (
              <a className="link-card" href={l.url} target="_blank" rel="noreferrer" key={l.url}>
                <span>
                  <strong>{l.label}</strong>
                  <small>{l.text}</small>
                </span>
                <Icon name="external" size={20} />
              </a>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "next",
      title: "More on the Way",
      icon: "next",
      content: () => (
        <>
          <SectionHeading title="More is on the way" text="We are building more tools for students. A few of the things coming next:" />
          <div className="next-grid">
            {comingSoon.map((c) => (
              <div className="next-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="soon-chip">Coming soon</span>
              </div>
            ))}
          </div>
          <div className="next-cta">
            <Button variant="secondary" onClick={() => onNavigate("stories", "newsletter")}>
              Get told when they launch <Icon name="arrow" size={17} />
            </Button>
          </div>
        </>
      ),
    },
  ];

  const open = sections.find((s) => s.id === view);

  return (
    <main>
      <PageHero title="Student Resources" tagline="Everything you need to stay on top of your semester." />

      {!open && (
        <section className="section" id="resource-list">
          <div className="resource-grid">
            {sections.map((s) => (
              <button type="button" className="resource-card" key={s.id} onClick={() => onNavigate("resources", s.id)}>
                <svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">
                  {cardIcons[s.icon]}
                </svg>
                <span className="resource-title">{cardLabel[s.id] ?? s.title}</span>
                <Icon name="arrow" size={20} />
              </button>
            ))}
          </div>
        </section>
      )}

      {open && (
        <section className="section resource-view" id={open.id}>
          <button type="button" className="resource-back" onClick={() => onNavigate("resources")}>
            <Icon name="arrow" size={17} /> All resources
          </button>
          {open.content()}
        </section>
      )}
    </main>
  );
}

import type { CSSProperties } from "react";
import Faqs from "../components/Faqs";
import logoCesab from "../assets/logo-cesab.webp";
import logoConference from "../assets/logo-conference.webp";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import FeedbackForm from "../components/FeedbackForm";
import { executives, formatPhone, phoneHref } from "../data/people";
import { clickable } from "../lib/clickable";
import type { OpenDetail, Navigate } from "../types";

const coreValues = [
  { name: "Innovation", text: "Embracing cutting-edge technology, modern software, and sustainable solutions in civil engineering practice." },
  { name: "Integrity", text: "Upholding strict ethical standards, professional accountability, and quality in all operations." },
  { name: "Safety & Sustainability", text: "Promoting infrastructure resilience and environmentally conscious design for societal well-being." },
  { name: "Excellence", text: "Striving for top-tier academic performance, practical mastery, and administrative professionalism." },
  { name: "Leadership & Empowerment", text: "Mentoring students to become proactive industry leaders, problem-solvers, and innovators." },
  { name: "Collaboration", text: "Building strategic partnerships between academia, student bodies, and leading corporate organizations." },
];

const cesab = [
  "The Civil Engineering Students Academic Board (CESAB) is established to support and improve academic performance, research skills, and professional development among students in the department.",
  "It organizes tutorials, seminars, mentorship programs, industry-focused events, and other academic activities that help students better understand core courses and prepare for real engineering practice.",
];

const conference = [
  "Annual student led conference hosted by NICE-SA UNILAG that serves as a bridge between classroom and professional world, and preparing undergraduates for real world engineering problems.",
  "Focuses on Sustainability, Professional networking, industry integration and problem solving skills.",
];

export default function AboutPage({ openDetail, onNavigate }: { openDetail: OpenDetail; onNavigate: Navigate }) {
  return (
    <main>
      <PageHero title="About CESS" />

      <section className="section split-section" id="about-cess">
        <div>
          <SectionHeading title="Our Story" />
          <p className="body-copy">
            Founded alongside one of Nigeria's pioneering faculties at the University of Lagos in 1962, the
            Department of Civil and Environmental Engineering has consistently produced leading minds driving global
            infrastructure.
          </p>
          <p className="body-copy">
            Our student body has formally evolved into the Nigerian Institution of Civil Engineers Students' Affiliate
            (NICE-SA), UNILAG Chapter. This strategic branding aligns our students directly with the apex national civil
            engineering body, providing our members with direct mentorship, professional exposure, and industry networks.
          </p>
          <p className="body-copy">
            Today, NICE-SA UNILAG represents hundreds of ambitious student engineers across all levels. Through annual
            technical conferences, hands-on software bootcamps, industrial site visits, and collaborative sports events,
            the association serves as the bridge connecting academic training with corporate practice—preparing our members
            to build the resilient communities of tomorrow.
          </p>
        </div>
        <div className="principles">
          <div>
            <Icon name="building" />
            <strong>Mission</strong>
            <p>
              To empower Civil and Environmental Engineering students at the University of Lagos through practical skill
              acquisition, industry engagement, continuous learning, and leadership development, bridging the gap between
              classroom theory and real-world engineering practice.
            </p>
          </div>
          <div>
            <Icon name="book" />
            <strong>Vision</strong>
            <p>
              To be the premier student engineering chapter in Africa, recognized for nurturing world-class, innovative,
              and ethically grounded civil engineers who drive sustainable infrastructure development.
            </p>
          </div>
        </div>
        <h3 className="values-title">Core Values</h3>
        <div className="values-grid">
          {coreValues.map(({ name, text }, i) => (
            // Each value hangs from a rope off a safety-striped beam and swings from a bolt at one corner.
            <div className={`hang ${(i + Math.floor(i / 3)) % 2 ? "pin-right" : "pin-left"}`} style={{ "--d": `${i * -0.8}s` } as CSSProperties} key={name}>
              <i className="rope" aria-hidden="true" />
              <div className="value-card">
                <strong>{name}</strong>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section soft" id="leadership">
        <div className="section-heading">
          <h2>Meet the Excos</h2>
        </div>
        <div className="profile-grid">
          {executives.map(({ name, role, level, phone, photo, focus }) => (
            <article className="profile-card" key={name}>
              <div className="profile-avatar" role="img" aria-label={name} style={{ backgroundImage: `url(${photo})`, backgroundPosition: `center ${focus}%` }} />
              <h3>{name}</h3>
              <span>{role}</span>
              {level && <p>{level}</p>}
              <a className="profile-phone" href={phoneHref(phone)}>
                <Icon name="phone" size={14} />
                {formatPhone(phone)}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="subdivisions">
        <SectionHeading title="Our Subdivisions" />
        <div className="division-grid">
          <article
            className="clickable-card"
            {...clickable(() => openDetail({ eyebrow: "SUB-DIVISION", title: "CESAB", body: cesab }))}
          >
            <img src={logoCesab} alt="CESAB" className="division-logo" width={312} height={120} />
            <h3>CESAB</h3>
            <p>{cesab[0]}</p>
            <span className="text-link">
              Learn more <Icon name="arrow" size={17} />
            </span>
          </article>
          <article
            className="clickable-card"
            {...clickable(() => openDetail({ eyebrow: "SUB-DIVISION", title: "CESS Conference X.0", body: conference }))}
          >
            <img src={logoConference} alt="CESS Conference" className="division-logo" width={421} height={144} />
            <h3>CESS Conference X.0</h3>
            <p>{conference[0]}</p>
            <span className="text-link">
              Learn more <Icon name="arrow" size={17} />
            </span>
          </article>
        </div>
      </section>

      <Faqs onNavigate={onNavigate} />

      <section className="section form-section" id="feedback">
        <div>
          <SectionHeading
            eyebrow="SHARE YOUR THOUGHTS"
            title="How can we serve you better?"
            text="Any ideas, concerns or feedback? Your message comes directly to us."
          />
        </div>
        <FeedbackForm />
      </section>
    </main>
  );
}

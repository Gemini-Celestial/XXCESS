import presidentPhoto from "../assets/exco/olamide.webp";
import EventCard from "../components/EventCard";
import HeroBridge from "../components/HeroBridge";
import Icon from "../components/Icon";
import Marquee from "../components/Marquee";
import SectionHeading from "../components/SectionHeading";
import { upcomingEvents } from "../data/events";
import type { Navigate, OpenDetail } from "../types";

export default function HomePage({ onNavigate, openDetail }: { onNavigate: Navigate; openDetail: OpenDetail }) {
  return (
    <main>
      <section className="hero">
        <HeroBridge />
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="visually-hidden">Welcome to the </span>
              <span className="hero-main-line">Civil Engineering Students</span>
              <span>Society</span>
            </h1>
            <p>Empowering the next generation of civil engineers for innovation, impact, academic and career excellence.</p>
            <div className="hero-actions">
              <button
                className="btn btn-primary hero-explore"
                onClick={() => document.getElementById("welcome")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore <Icon name="down" size={18} />
              </button>
            </div>
          </div>
        </div>
        <Marquee />
      </section>

      <section className="section welcome" id="welcome">
        <SectionHeading eyebrow="A WORD FROM THE LEADERSHIP" title="Welcome message" />
        <div className="messages">
          <article className="president-message">
            <div className="president-photo">
              <img
                src={presidentPhoto}
                alt="Olamide Onibalusi, CESS President 26/27"
                width={900}
                height={1100}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="president-copy">
              <div className="quote">“</div>
              <h3>WELCOME TO NICE-SA UNILAG</h3>
              <p>
                NICE-SA UNILAG is a unified body of civil engineering students, bound by a shared purpose and a common
                commitment to excellence. We believe that civil engineers build more than structures; we build communities,
                institutions, and the future of our nation. Our association exists to support students academically, to
                connect them with industry professionals, and to prepare them to become engineers who are as competent as
                they are conscientious.
              </p>
              <p>
                We grow on continuity. Every achievement of this association rests on the work of those who came before us,
                and every effort we make today is an investment in those who will follow. It is this unbroken chain of
                leadership, service, and shared knowledge that keeps our foundation strong from one generation to the next.
              </p>
              <p>
                On this website, you will find our latest news, events, and resources, as well as the stories of the people
                who make this community what it is. Whether you are a student, an alumnus, a professional, or a partner, we
                invite you to explore, to engage, and to build with us.
              </p>
              <div className="signature-line" />
              <strong>Olamide Onibalusi</strong>
              <span>CESS President 26/27</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section events-section">
        <div className="heading-row">
          <div className="section-heading">
            <h2>Our Upcoming Events </h2>
          </div>
          <button className="text-link" onClick={() => onNavigate("activities")}>
            See all <Icon name="arrow" size={17} />
          </button>
        </div>
        <div className="card-grid">
          {upcomingEvents.map((event) => (
            <EventCard key={event.title} {...event} onOpen={openDetail} />
          ))}
        </div>
      </section>
    </main>
  );
}

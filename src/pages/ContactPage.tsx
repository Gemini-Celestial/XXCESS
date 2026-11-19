import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import { site } from "../data/site";

export default function ContactPage() {
  return (
    <main>
      <PageHero title="Contact Us" tagline="Let’s start a conversation." />

      <section className="section contact-solo">
        <SectionHeading title="We’d love to hear from you" text="For sponsorships, partnerships and enquiries from outside the society." align="center" />
        <ContactForm />
        <p className="contact-email">
          Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
    </main>
  );
}

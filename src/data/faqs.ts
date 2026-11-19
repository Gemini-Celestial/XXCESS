import type { Page } from "../types";

export type FaqLink = { label: string; page: Page; section?: string };

/** Questions about the association. Optional `link` adds a button that jumps to the right place on the site. */
export const faqs: { q: string; a: string; link?: FaqLink }[] = [
  {
    q: "What is CESS?",
    a: "CESS is the Civil Engineering Students Society of the University of Lagos (NICE-SA UNILAG), the students' association for civil engineering students. It was founded alongside one of the university's pioneering faculties.",
    link: { label: "Read our story", page: "about", section: "about-cess" },
  },
  {
    q: "Who is CESS for?",
    a: "Civil engineering students of the University of Lagos. Everything we do is aimed at helping them grow academically, professionally and socially.",
  },
  {
    q: "What does CESS do?",
    a: "We run academic, professional and social programmes for our students, such as the CESS Conference, the HOD Games and software training, with our sub-divisions leading different parts of that work.",
    link: { label: "See our activities", page: "activities", section: "events" },
  },
  {
    q: "Who leads the society?",
    a: "An executive committee of students, headed by the President, leads CESS. You can meet each executive, with their roles and levels, on the About page.",
    link: { label: "Meet the executives", page: "about", section: "leadership" },
  },
  {
    q: "What are the sub-divisions?",
    a: "They are the arms of the society that handle specific areas of student life and work. Each one is described on the About page.",
    link: { label: "Explore the sub-divisions", page: "about", section: "subdivisions" },
  },
  {
    q: "How can I get involved?",
    a: "Attend our events, volunteer with a sub-division, or support what we do. The Get Involved page shows every way to take part.",
    link: { label: "Get involved", page: "involved" },
  },
  {
    q: "I have a suggestion, a complaint or a compliment. Where do I send it?",
    a: "Through our feedback form. It is open to everyone, whether you are a member, a student, an alumnus or a visitor.",
    link: { label: "Open the feedback form", page: "about", section: "feedback" },
  },
  {
    q: "My company or organisation wants to sponsor or partner with CESS. Who do we speak to?",
    a: "Use the Contact page. It is meant for sponsors, partners and anyone reaching us from outside the society.",
    link: { label: "Contact us", page: "contact" },
  },
  {
    q: "How do I keep up with what CESS is doing?",
    a: "Subscribe to our newsletter for new stories and announcements, and follow @cessunilag on social media.",
    link: { label: "Subscribe to the newsletter", page: "stories", section: "newsletter" },
  },
];

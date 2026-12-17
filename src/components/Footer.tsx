import { useState } from "react";
import { site } from "../data/site";
import { linkProps } from "../lib/link";
import { urlFor } from "../lib/routes";
import { subscribeOnSubstack } from "../lib/subscribe";
import type { Navigate } from "../types";
import Logo from "./Logo";
import SocialIcon, { type SocialName } from "./SocialIcon";

const socialLinks: { name: SocialName; label: string; href: string }[] = [
  { name: "instagram", label: "Instagram", href: site.social.instagram },
  { name: "linkedin", label: "LinkedIn", href: site.social.linkedin },
  { name: "tiktok", label: "TikTok", href: site.social.tiktok },
  { name: "x", label: "X", href: site.social.x },
];

export default function Footer({ onNavigate }: { onNavigate: Navigate }) {
  const [email, setEmail] = useState("");

  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Logo inverse />
          <p>Empowering the next generation of civil engineers for innovation, growth, academic and career excellence.</p>
          <strong>{site.email}</strong>
          <div className="social-links" aria-label="CESS social media">
            {socialLinks.map(({ name, label, href }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`CESS on ${label}`}>
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a {...linkProps(urlFor("about"), () => onNavigate("about"))}>About us</a>
            <a {...linkProps(urlFor("activities"), () => onNavigate("activities"))}>Events</a>
            <a {...linkProps(urlFor("stories"), () => onNavigate("stories"))}>Stories</a>
            <a {...linkProps(urlFor("resources"), () => onNavigate("resources"))}>Resources</a>
          </div>
          <div>
            <span>CONNECT</span>
            <a {...linkProps(urlFor("involved"), () => onNavigate("involved"))}>Get involved</a>
            <a {...linkProps(urlFor("contact"), () => onNavigate("contact"))}>Contact Us</a>
          </div>
        </div>
        <div className="footer-signup">
          <span>STAY IN THE LOOP</span>
          <h3>Subscribe to our Monthly Newsletters</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              subscribeOnSubstack(email);
            }}
          >
            <input
              type="email"
              required
              placeholder="Email address"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <svg className="footer-wordmark" viewBox="0 0 1160 150" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="wordmark-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".3" />
            <stop offset=".75" stopColor="#fff" stopOpacity=".08" />
            <stop offset="1" stopColor="#fff" stopOpacity=".05" />
          </linearGradient>
        </defs>
        <text x="0" y="130" textLength="1160" lengthAdjust="spacingAndGlyphs" fill="url(#wordmark-fade)">
          CESSUNILAG
        </text>
      </svg>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Civil Engineering Students’ Society, University of Lagos.</span>
      </div>
    </footer>
  );
}

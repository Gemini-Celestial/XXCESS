import { useState } from "react";
import { navItems } from "../data/site";
import { linkProps } from "../lib/link";
import { urlFor } from "../lib/routes";
import type { Navigate, Page } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import Logo from "./Logo";

export default function Header({ page, onNavigate }: { page: Page; onNavigate: Navigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const go = (target: Page, section?: string) => {
    onNavigate(target, section);
    setMobileOpen(false);
    setOpenGroup(null);
  };

  const contactButton = (
    <Button onClick={() => go("contact")}>
      Contact Us <Icon name="arrow" size={17} />
    </Button>
  );

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="logo-button" {...linkProps("/", () => go("home"))} aria-label="CESS home">
          <Logo />
        </a>
        <nav className={`nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <div className={`nav-group ${openGroup === item.label ? "open" : ""}`} key={item.label}>
              <a
                className={`nav-link ${page === item.page ? "active" : ""}`}
                {...linkProps(urlFor(item.page as Exclude<Page, "detail" | "post">), () => {
                  // In the phone menu a parent with a dropdown opens it; everywhere else it goes to the page.
                  if (item.items && window.matchMedia("(max-width: 1100px)").matches) {
                    setOpenGroup(openGroup === item.label ? null : item.label);
                  } else go(item.page);
                })}
              >
                {item.label}
                {item.items && <Icon name="chevron" size={14} />}
              </a>
              {item.items && (
                <div className="dropdown">
                  {item.items.map((sub) => (
                    <a key={sub.label} {...linkProps(urlFor(item.page as Exclude<Page, "detail" | "post">, sub.section), () => go(item.page, sub.section))}>
                      {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mobile-contact">{contactButton}</div>
        </nav>
        <div className="header-cta">{contactButton}</div>
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}

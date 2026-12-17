import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AboutPage from "./pages/AboutPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ContactPage from "./pages/ContactPage";
import DetailPage from "./pages/DetailPage";
import HomePage from "./pages/HomePage";
import InvolvedPage from "./pages/InvolvedPage";
import PostRoute from "./pages/PostRoute";
import ResourcesPage from "./pages/ResourcesPage";
import StoriesPage from "./pages/StoriesPage";
import { postSlug, type Post } from "./lib/posts";
import { pagePaths, parsePath, urlFor, type Route } from "./lib/routes";
import { applyMeta, metaForRoute } from "./lib/pageMeta";
import type { Detail, Navigate, OpenDetail, Page } from "./types";

const here = () => window.location.pathname + window.location.hash;
/** Adds a step to the browser history (so Back and shared links work), unless we are already there. */
const push = (url: string) => {
  if (here() !== url) window.history.pushState(null, "", url);
};

/** The page the address bar points at. An address the site doesn't have goes to the home page. */
const initialRoute = (): Route => {
  const route = parsePath(window.location.pathname);
  if (!route) {
    window.history.replaceState(null, "", "/");
    return { page: "home" };
  }
  return route;
};

const parentOf = (route: Route): Page => (route.page === "detail" ? (route.detail?.path?.startsWith("/divisions") ? "about" : "activities") : route.page === "post" ? "stories" : "home");

const scrollToSection = (section: string | null | undefined, smooth: boolean) => {
  const el = section ? document.getElementById(section) : null;
  const top = el ? el.getBoundingClientRect().top + window.scrollY - 90 : 0;
  window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
};

export default function App() {
  const [start] = useState(initialRoute);
  const [page, setPage] = useState<Page>(start.page);
  const [detail, setDetail] = useState<Detail | null>(start.detail ?? null);
  const [post, setPost] = useState<Post | null>(null);
  const [slug, setSlug] = useState<string | null>(start.postSlug ?? null);
  // The page to return to when "Back" is pressed on a detail page.
  const [previousPage, setPreviousPage] = useState<Page>(parentOf(start));
  const [resourceView, setResourceView] = useState<string | null>(start.resourceView ?? null);

  // Browser Back/Forward buttons: show the page the address now points at.
  useEffect(() => {
    const onPop = () => {
      const route = parsePath(window.location.pathname) ?? { page: "home" as Page };
      setPage(route.page);
      setDetail(route.detail ?? null);
      setSlug(route.postSlug ?? null);
      setPost(null);
      setResourceView(route.resourceView ?? null);
      if (route.page === "detail" || route.page === "post") setPreviousPage(parentOf(route));
      requestAnimationFrame(() => scrollToSection(window.location.hash.slice(1), false));
    };
    window.addEventListener("popstate", onPop);
    // Opening a link that ends in #section scrolls to that section.
    if (window.location.hash) requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(window.location.hash.slice(1), false)));
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Each page gets its own title, description and address for search engines and link previews.
  useEffect(() => {
    applyMeta(metaForRoute({ page, detail, post, resourceView }));
  }, [page, detail, post, resourceView]);

  // Sections fade and slide up as they scroll into view. The hidden state is only applied by this script,
  // so the page stays fully visible if scripting fails or the visitor prefers reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll<HTMLElement>("main > section:not(.hero):not(.page-hero):not(.detail-hero)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [page]);

  // Cards rock slightly toward the pointer (a flat, one-axis tilt) as well as zooming. Mouse and pen only.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".event-card, .profile-card, .division-grid article, .impact-grid article, .principles > div, .gallery article, .president-message, .contact-item, .resource-card";
    let current: HTMLElement | null = null;
    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.classList.remove("tilting");
      el.style.removeProperty("--r");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(selector) ?? null;
      if (el !== current) {
        reset(current);
        current = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      el.classList.add("tilting");
      // One-axis tilt, like turning a steering wheel: the side the pointer is on drops, the other lifts.
      el.style.setProperty("--r", `${(x * 5).toFixed(2)}deg`);
    };
    const onLeave = () => {
      reset(current);
      current = null;
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const navigate: Navigate = (target, section) => {
    // The Resources page is a set of cards: the section picks which card is open (none = the card list).
    if (target === "resources") setResourceView(section ?? null);
    if (target !== "detail" && target !== "post") push(urlFor(target, section));
    if (target === page && target !== "resources") {
      scrollToSection(section, true);
      return;
    }
    setPage(target);
    // Wait for the new page (or opened card) to render, then jump to its section or the top.
    if (section || target === "resources") requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(section, false)));
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDetail: OpenDetail = (nextDetail) => {
    if (page !== "detail") setPreviousPage(page);
    setDetail(nextDetail);
    setPage("detail");
    push(nextDetail.path ?? pagePaths.home);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openPost = (nextPost: Post) => {
    setPreviousPage("stories");
    setPost(nextPost);
    setSlug(postSlug(nextPost));
    setPage("post");
    push(`/stories/${postSlug(nextPost)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "about":
        return <AboutPage openDetail={openDetail} onNavigate={navigate} />;
      case "activities":
        return <ActivitiesPage openDetail={openDetail} />;
      case "stories":
        return <StoriesPage onOpenPost={openPost} />;
      case "resources":
        return <ResourcesPage onNavigate={navigate} view={resourceView} />;
      case "involved":
        return <InvolvedPage onNavigate={navigate} />;
      case "contact":
        return <ContactPage />;
      case "post":
        return <PostRoute slug={slug} post={post} onBack={() => navigate(previousPage)} onOpenPost={openPost} />;
      case "detail":
        if (detail) {
          return (
            <DetailPage
              detail={detail}
              onBack={() => navigate(previousPage)}
              onContact={() => navigate("contact")}
              onGallery={() => navigate("activities", "gallery")}
            />
          );
        }
        return <HomePage onNavigate={navigate} openDetail={openDetail} />;
      default:
        return <HomePage onNavigate={navigate} openDetail={openDetail} />;
    }
  };

  return (
    <div className="app">
      <Header page={page} onNavigate={navigate} />
      {renderPage()}
      <Footer onNavigate={navigate} />
    </div>
  );
}

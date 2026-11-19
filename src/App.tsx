import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AboutPage from "./pages/AboutPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ContactPage from "./pages/ContactPage";
import DetailPage from "./pages/DetailPage";
import HomePage from "./pages/HomePage";
import InvolvedPage from "./pages/InvolvedPage";
import PostPage from "./pages/PostPage";
import ResourcesPage from "./pages/ResourcesPage";
import StoriesPage from "./pages/StoriesPage";
import type { Post } from "./lib/posts";
import type { Detail, Navigate, OpenDetail, Page } from "./types";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [post, setPost] = useState<Post | null>(null);
  // The page to return to when "Back" is pressed on a detail page.
  const [previousPage, setPreviousPage] = useState<Page>("home");
  const [resourceView, setResourceView] = useState<string | null>(null);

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
    const scrollToTarget = (smooth: boolean) => {
      const el = section ? document.getElementById(section) : null;
      const top = el ? el.getBoundingClientRect().top + window.scrollY - 90 : 0;
      window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    };
    if (target === page && target !== "resources") {
      scrollToTarget(true);
      return;
    }
    setPage(target);
    // Wait for the new page (or opened card) to render, then jump to its section or the top.
    if (section || target === "resources") requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(false)));
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDetail: OpenDetail = (nextDetail) => {
    if (page !== "detail") setPreviousPage(page);
    setDetail(nextDetail);
    navigate("detail");
  };

  const openPost = (nextPost: Post) => {
    setPreviousPage("stories");
    setPost(nextPost);
    navigate("post");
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
        if (post) {
          return (
            <PostPage
              post={post}
              onBack={() => {
                setPage(previousPage);
                window.scrollTo({ top: 0 });
              }}
            />
          );
        }
        return <StoriesPage onOpenPost={openPost} />;
      case "detail":
        if (detail) {
          return (
            <DetailPage
              detail={detail}
              onBack={() => {
                setPage(previousPage);
                window.scrollTo({ top: 0 });
              }}
              onContact={() => navigate("contact")}
              onGallery={() => navigate("activities")}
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

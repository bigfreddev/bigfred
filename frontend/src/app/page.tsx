"use client";

import { useEffect, useState } from "react";
import "./dhysem-home.css";

const navigation = [
  { label: "Shop", href: "#shop" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#our-story" },
];

function Icon({ name }: { name: "search" | "user" | "bag" | "menu" | "close" }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "search") {
    return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
  }
  if (name === "user") {
    return <svg {...common}><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.6-3.4 3-5.2 7-5.2s6.4 1.8 7 5.2" /></svg>;
  }
  if (name === "bag") {
    return <svg {...common}><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
  }
  if (name === "close") {
    return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
  return <svg {...common}><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
}

export default function HomePage() {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [naturalCount, setNaturalCount] = useState(0);
  const [batchCount, setBatchCount] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const bannerBackground = document.getElementById("dh-banner-bg");
      if (bannerBackground && window.scrollY < window.innerHeight * 1.2) {
        bannerBackground.style.translate = `0 ${window.scrollY * 0.25}px`;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const revealTimer = window.setTimeout(() => setRevealed(true), 80);

    let animationFrame = 0;
    let startedAt = 0;
    const duration = 2000;
    const animateCounters = (now: number) => {
      if (!startedAt) startedAt = now;
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setNaturalCount(Math.floor(eased * 40));
      setBatchCount(Math.floor(eased * 128));
      if (progress < 1) animationFrame = window.requestAnimationFrame(animateCounters);
    };
    const counterTimer = window.setTimeout(() => {
      animationFrame = window.requestAnimationFrame(animateCounters);
    }, 1100);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") window.cancelAnimationFrame(animationFrame);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(revealTimer);
      window.clearTimeout(counterTimer);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <main className="dhysem-home">
      {announcementVisible && (
        <div className="dh-announcement">
          <div className="dh-announcement-copy">
            <span>Complimentary shipping on orders over GH₵500</span>
            <span className="dh-announcement-diamond" aria-hidden="true">◇</span>
            <span>Discover the new body care collection</span>
          </div>
          <button
            className="dh-announcement-close"
            type="button"
            aria-label="Close announcement"
            onClick={() => setAnnouncementVisible(false)}
          >
            <Icon name="close" />
          </button>
        </div>
      )}

      <header className={`dh-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="dh-nav-inner">
          <nav className="dh-nav-links" aria-label="Main navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>

          <button
            className={`dh-menu-toggle ${mobileMenuOpen ? "is-active" : ""}`}
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} />
          </button>

          <a className="dh-logo" href="/" aria-label="DHYSEM home">DHYSEM</a>

          <div className="dh-nav-actions">
            <button type="button" aria-label="Search" className="dh-nav-action dh-hide-mobile">
              <Icon name="search" />
              <span>Search</span>
            </button>
            <a href="/account" className="dh-nav-action dh-hide-mobile" aria-label="Account">
              <Icon name="user" />
              <span>Account</span>
            </a>
            <a href="#bag" className="dh-nav-action" aria-label="Shopping bag">
              <Icon name="bag" />
              <span>Bag</span>
              <span className="dh-bag-count">0</span>
            </a>
          </div>
        </div>
      </header>

      <div className={`dh-mobile-menu ${mobileMenuOpen ? "is-open" : ""}`} aria-hidden={!mobileMenuOpen}>
        {navigation.map((item, index) => (
          <a
            href={item.href}
            key={item.label}
            style={{ transitionDelay: mobileMenuOpen ? `${index * 80}ms` : "0ms" }}
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={closeMobileMenu}
          >
            {item.label}
          </a>
        ))}
        <a
          href="/account"
          style={{ transitionDelay: mobileMenuOpen ? "240ms" : "0ms" }}
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={closeMobileMenu}
        >
          Account
        </a>
      </div>

      <section className="dh-banner" id="home">
        <div className="dh-banner-bg" id="dh-banner-bg" aria-hidden="true" />
        <div className="dh-banner-veil" aria-hidden="true" />
        <div className="dh-sparkles" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => (
            <span
              className="dh-sparkle"
              key={index}
              style={{
                left: `${(index * 37 + 11) % 100}%`,
                top: `${42 + ((index * 19) % 55)}%`,
                animationDelay: `${(index * 1.37) % 9}s`,
                animationDuration: `${7 + ((index * 7) % 6)}s`,
                width: `${3 + ((index * 3) % 6)}px`,
                height: `${3 + ((index * 3) % 6)}px`,
              }}
            />
          ))}
        </div>

        <div className="dh-banner-content">
          <div className={`dh-eyebrow dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "300ms" }}>
            New Botanical Collection
          </div>

          <h1 className={`dh-banner-title dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "500ms" }}>
            Pure Nature,<br />
            <em>Dressed in Gold</em>
          </h1>

          <p className={`dh-banner-lead dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "700ms" }}>
            Luxurious, hand-crafted skincare inspired by the gardens of Africa.
            Each DHYSEM formula is thoughtfully made to restore radiance,
            softness and balance.
          </p>

          <div className={`dh-cta-group dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "900ms" }}>
            <a href="#shop" className="dh-btn dh-btn-primary">
              Shop Now <span className="dh-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#our-story" className="dh-btn dh-btn-ghost">Our Story</a>
          </div>

          <div className={`dh-banner-stats dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "1100ms" }}>
            <div className="dh-stat">
              <h2>{naturalCount}+</h2>
              <p>Natural Ingredients</p>
            </div>
            <div className="dh-stat">
              <h2>{batchCount}</h2>
              <p>Hand-Crafted Batches</p>
            </div>
            <div className="dh-stat">
              <h2>100%</h2>
              <p>Cruelty Free</p>
            </div>
          </div>
        </div>

        <div className={`dh-scroll-cue dh-reveal ${revealed ? "is-visible" : ""}`} style={{ transitionDelay: "1400ms" }}>
          <span className="dh-mouse"><i /></span>
          <span>Scroll</span>
        </div>
      </section>
    </main>
  );
}

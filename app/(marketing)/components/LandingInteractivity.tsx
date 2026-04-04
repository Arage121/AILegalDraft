"use client";
import { useEffect } from "react";

export default function LandingInteractivity() {
  useEffect(() => {
    // Custom cursor
    const dot = document.createElement("div");
    dot.id = "dot-cursor";
    const ring = document.createElement("div");
    ring.id = "ring-cursor";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let ringX = -40, ringY = -40;
    let dotX = -20, dotY = -20;
    let firstMove = true;
    let raf: number;

    const onMouseMove = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      dot.style.left = dotX + "px";
      dot.style.top = dotY + "px";
      if (firstMove) {
        ringX = dotX;
        ringY = dotY;
        firstMove = false;
      }
    };

    const animate = () => {
      ringX += (dotX - ringX) * 0.35;
      ringY += (dotY - ringY) * 0.35;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      raf = requestAnimationFrame(animate);
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a,button,[role=button]")) dot.classList.add("hover");
      else dot.classList.remove("hover");
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    raf = requestAnimationFrame(animate);

    // Scroll: add .scrolled to nav
    const nav = document.getElementById("main-nav");
    const onScroll = () => {
      if (nav) {
        if (window.scrollY > 20) {
          nav.style.boxShadow = "0 4px 24px rgba(17,17,23,0.08)";
        } else {
          nav.style.boxShadow = "";
        }
      }
    };
    window.addEventListener("scroll", onScroll);

    // Reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
          }
        });
      },
      { threshold: 0.1 }
    );
    const revealEls = document.querySelectorAll(".reveal, .t-row");
    revealEls.forEach((el) => observer.observe(el));

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      observer.disconnect();
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}

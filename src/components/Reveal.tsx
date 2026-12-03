"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const targets = [
  ".section-head",
  ".covers > li",
  ".benefits > li",
  ".tools > li",
  ".split > *",
  ".closing",
  ".exam-card",
  ".cols > li",
  ".narrow > .panel",
].join(",");

// Hanya elemen di bawah layar yang disembunyikan dulu, jadi isi tetap tampil tanpa JavaScript.
export default function Reveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hidden = [...document.querySelectorAll<HTMLElement>(targets)].filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--delay", `${i * 70}ms`);
            el.classList.add("in");
            observer.unobserve(el);
            el.addEventListener("transitionend", () => el.classList.remove("reveal", "in"), { once: true });
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    hidden.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      hidden.forEach((el) => el.classList.remove("reveal", "in"));
    };
  }, [path]);

  return null;
}

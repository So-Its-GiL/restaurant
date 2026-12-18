"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ParallaxBg from "./ParallaxBg";

const slides = [
  { img: "/img/live/slide5.webp", line: "Bringing your restaurant & bar vision to life." },
  { img: "/img/live/slide2.webp", line: "Concepts crafted with form, hospitality and heart." },
  { img: "/img/live/slide3.webp", line: "From strategy to opening day, every detail considered." },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero2">
      {slides.map((s, n) => (
        <div key={s.img} className={`hero2__slide ${n === i ? "is-on" : ""}`}>
          <ParallaxBg src={s.img} speed={0.4} />
        </div>
      ))}
      <div className="hero2__shade" />
      <div className="hero2__content">
        <h1 className="hero2__word">año</h1>
        <p className="hero2__sub">restaurant &amp; bar consulting</p>
        <p key={i} className="hero2__line">{slides[i].line}</p>
        <Link href="/about/" className="btn btn--ghost">Explore</Link>
      </div>
      <div className="hero2__dots">
        {slides.map((s, n) => (
          <button key={s.img} className={n === i ? "is-on" : ""} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} />
        ))}
      </div>
    </section>
  );
}

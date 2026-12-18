"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/portfolio";

export default function PortfolioBrowser() {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const p = projects[index];

  // Open the project named in the URL hash (e.g. /portfolio/#kata), and keep it in sync.
  useEffect(() => {
    const fromHash = () => {
      const i = projects.findIndex((x) => `#${x.slug}` === window.location.hash);
      if (i >= 0) setIndex(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = useCallback((i: number, scroll = false) => {
    const n = (i + projects.length) % projects.length;
    setIndex(n);
    history.replaceState(null, "", `#${projects[n].slug}`);
    strip.current
      ?.querySelectorAll<HTMLElement>(".pthumb")
      [n]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    if (scroll) detail.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (!zoom) return;
    document.documentElement.classList.add("no-scroll");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  const scrollStrip = (dir: number) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="section section--cream pbrowser">
      <div className="pstrip">
        <button className="pstrip__arrow" onClick={() => scrollStrip(-1)} aria-label="Scroll projects left">
          ‹
        </button>
        <div className="pstrip__track" ref={strip} role="tablist" aria-label="Projects">
          {projects.map((x, i) => (
            <button
              key={x.slug}
              role="tab"
              aria-selected={i === index}
              className={`pthumb ${i === index ? "is-active" : ""}`}
              onClick={() => select(i)}
            >
              <img src={x.thumb} alt="" loading="lazy" />
              <span className="pthumb__overlay">
                {x.name}
                <small>{x.location}</small>
              </span>
            </button>
          ))}
        </div>
        <button className="pstrip__arrow" onClick={() => scrollStrip(1)} aria-label="Scroll projects right">
          ›
        </button>
      </div>

      <div className="pdetail" ref={detail} key={p.slug} role="tabpanel">
        <div className="pdetail__top">
          <div className="pdetail__cover">
            <img src={p.cover} alt={`${p.name} concept`} />
          </div>
          <div className="pdetail__info">
            <p className="kicker">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </p>
            <h2>{p.name}</h2>
            <p className="pdetail__loc">{p.location}</p>
            <dl className="pdetail__meta">
              <div>
                <dt>Opening</dt>
                <dd>{p.opening}</dd>
              </div>
              {p.underLevels && (
                <div>
                  <dt>Created under</dt>
                  <dd>LEVELS</dd>
                </div>
              )}
            </dl>
            <p className="pdetail__body">{p.body}</p>
          </div>
        </div>

        <div className="pdetail__gallery">
          <p className="kicker">Gallery</p>
          <button className="pgallery" onClick={() => setZoom(true)} aria-label="Open gallery full size">
            <img
              src={p.gallerySmall}
              srcSet={`${p.gallerySmall} 900w, ${p.gallery} 2000w`}
              sizes="(max-width: 900px) 100vw, 1100px"
              alt={`${p.name} gallery`}
              loading="lazy"
            />
            <span className="pgallery__hint">Click to enlarge</span>
          </button>
        </div>

        <div className="pdetail__nav">
          <button onClick={() => select(index - 1, true)}>
            ← {projects[(index - 1 + projects.length) % projects.length].name}
          </button>
          <button onClick={() => select(index + 1, true)}>
            {projects[(index + 1) % projects.length].name} →
          </button>
        </div>
      </div>

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${p.name} gallery`} onClick={() => setZoom(false)}>
          <button className="lightbox__close" aria-label="Close">×</button>
          <img src={p.gallery} alt={`${p.name} gallery`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

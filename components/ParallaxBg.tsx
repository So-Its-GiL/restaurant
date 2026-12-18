"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; speed?: number; className?: string; overlay?: string };

/**
 * Parallax background: the image moves slower than the page while you scroll.
 * Uses transform (GPU), so it also works on iPhone where background-attachment: fixed does not.
 */
export default function ParallaxBg({ src, speed = 0.35, className = "", overlay }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.parentElement!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div className={`plx ${className}`} aria-hidden="true">
      <div ref={ref} className="plx__img" style={{ backgroundImage: `url(${src})` }} />
      {overlay && <div className="plx__shade" style={{ background: overlay }} />}
    </div>
  );
}

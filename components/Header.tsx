"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";
import Socials from "./Socials";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`topbar ${scrolled ? "topbar--solid" : ""}`}>
        <Logo size="sm" subtitle={!scrolled} />
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => setOpen(true)}
        >
          <span className="menu-btn__label">Menu</span>
          <span className="menu-btn__lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <div className={`drawer-scrim ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} />
      <aside id="site-drawer" className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Close menu">
          <span />
          <span />
        </button>
        <nav className="drawer__nav">
          {nav.map((item, i) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.slice(0, -1));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : ""}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                tabIndex={open ? 0 : -1}
              >
                <small>0{i + 1}</small>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="drawer__foot">
          <Socials />
        </div>
      </aside>
    </>
  );
}

import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ParallaxBg from "@/components/ParallaxBg";
import Reveal from "@/components/Reveal";
import StoryCarousel from "@/components/StoryCarousel";
import { projects } from "@/lib/portfolio";

const ticker = ["Oltre", "Tavolo", ...projects.map((p) => p.name)];

const mission = [
  { t: "Strategic Report", img: "/img/live/strategic.webp", d: "Market research, trends and competitive analysis that give a panoramic view before a single plate is designed." },
  { t: "Concept Creation", img: "/img/live/concept.webp", d: "Unique, welcoming concepts that put the guest experience first while staying financially sound." },
  { t: "Branding Development", img: "/img/live/branding.webp", d: "Story, naming, logo and collaterals that carry your restaurant's personality long after guests leave." },
  { t: "Spatial Planning", img: "/img/live/spatial.webp", d: "Zoning, seating layouts and flow planned around how guests and teams really move." },
  { t: "Interior Concept", img: "/img/live/interior.webp", d: "Design direction and visualizations that make the concept tangible before construction begins." },
  { t: "Signature Advisory Program", img: "/img/live/advisory.webp", d: "Hands-on support from concept to opening day: tastings, hiring, plating standards and equipment." },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="ticker" aria-label="Selected projects">
        <div className="ticker__track">
          {[...ticker, ...ticker].map((n, k) => (
            <span key={k}>{n}<i aria-hidden="true">✦</i></span>
          ))}
        </div>
        <Link href="/portfolio/" className="ticker__all">See all portfolio →</Link>
      </section>

      <section className="press">
        <p className="kicker">As read and seen on</p>
        <div className="press__logos">
          <img src="/img/live/press-daily.webp" alt="Daily Tribune" />
          <img src="/img/live/press-bm.webp" alt="BusinessMirror" />
        </div>
      </section>

      <section className="band">
        <ParallaxBg src="/img/live/story4.webp" speed={0.3} overlay="linear-gradient(180deg, rgba(13,50,40,.86), rgba(13,50,40,.74))" />
        <Reveal effect="zoom" className="band__inner">
          <span className="tilde" aria-hidden="true">~</span>
          <p className="band__lead">
            We help restaurants and bars stand out. A boutique consultancy dedicated to bringing your vision to life
            with expertise, creativity, and passion for hospitality.
          </p>
        </Reveal>
      </section>

      <section className="section section--cream story-wrap">
        <StoryCarousel />
      </section>

      <section className="section mission">
        <ParallaxBg src="/img/live/texture.webp" speed={0.2} />
        <Reveal className="mission__head">
          <p className="kicker">Our Mission</p>
          <h2>Elevate your F&amp;B space for lasting success.</h2>
        </Reveal>
        <div className="mission__grid">
          {mission.map((m, k) => (
            <Reveal key={m.t} effect="up" delay={(k % 3) * 100} className="mcard">
              <div className="mcard__img"><img src={m.img} alt="" loading="lazy" /></div>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band band--tall band--light">
        <ParallaxBg src="/img/live/slide3.webp" speed={0.35} overlay="linear-gradient(90deg, rgba(239,237,231,.97) 32%, rgba(239,237,231,.55) 60%, rgba(239,237,231,0) 85%)" />
        <Reveal effect="left" className="band__inner band__inner--left">
          <h2>Services</h2>
          <p>
            Whether you&apos;re a restaurateur looking to expand your brand or an entrepreneur with a new concept in
            mind, we&apos;re here to help you create a dining &amp; drinking experience that is as unforgettable as it is
            unique.
          </p>
          <Link href="/services/" className="btn btn--light">Learn more</Link>
        </Reveal>
      </section>
    </>
  );
}

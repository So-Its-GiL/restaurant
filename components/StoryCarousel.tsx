"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const story = [
  { img: "/img/live/story1.webp", title: "Our Story", text: "año, aside from the amalgamation of our founder's name, means \u201Cform\u201D in Filipino. We take this meaning seriously, aiming to create concepts that are expertly crafted with the highest level of form, hospitality, humility, and professionalism.", cta: ["About Us", "/about/"] },
  { img: "/img/live/story2.webp", title: "Experience-driven", text: "We approach every project with the perspective of a seasoned restaurateur. Our expertise extends beyond theory into practice, bringing operational know-how to every concept we craft.", cta: ["Get Started", "/contact/"] },
  { img: "/img/live/story3.webp", title: "Your personal chef", text: "Our love for food and drinks drives us to create concepts that are not only delicious but memorable, with menus that resonate with our clients' vision.", cta: ["Our Services", "/services/"] },
  { img: "/img/live/story4.webp", title: "Every space", text: "We believe every space has the potential to be extraordinary, and we look for creative new ways for our clients to get the most out of their investments.", cta: ["Our Portfolio", "/portfolio/"] },
  { img: "/img/live/story5.webp", title: "Hospitality first", text: "\u201CWe are ladies and gentlemen, serving ladies and gentlemen.\u201D At every step we keep your guests' experience at heart.", cta: ["Get Started", "/contact/"] },
];

export default function StoryCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % story.length), 7000);
    return () => clearInterval(t);
  }, [i]);
  const s = story[i];

  return (
    <div className="story">
      <div className="story__media">
        {story.map((x, n) => (
          <img key={x.img} src={x.img} alt="" className={n === i ? "is-on" : ""} loading="lazy" />
        ))}
      </div>
      <div className="story__text" key={i}>
        <p className="kicker">0{i + 1} / 0{story.length}</p>
        <h2>{s.title}</h2>
        <p>{s.text}</p>
        <Link href={s.cta[1]} className="btn btn--light">{s.cta[0]}</Link>
        <div className="story__nav">
          <button onClick={() => setI((i - 1 + story.length) % story.length)} aria-label="Previous">←</button>
          <button onClick={() => setI((i + 1) % story.length)} aria-label="Next">→</button>
        </div>
      </div>
    </div>
  );
}

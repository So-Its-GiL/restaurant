import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Our Services" };

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" image="/img/live/slide2.webp" short />

      <section className="section section--cream">
        <div className="svc-cards">
          {services.map((s, i) => (
            <Reveal key={s.id} effect="up" delay={i * 90}>
              <a href={`#${s.id}`} className="svc-card">
                <img src={s.card} alt="" loading="lazy" />
                <span className="svc-card__num">0{i + 1}</span>
                <span className="svc-card__title">{s.title}</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="svc-intro">
          <h2>We craft fully-detailed results.</h2>
          <p>
            From developing a niche strategy report, creating a brand identity, providing a carefully curated concept
            design to helping in the pre-opening technical services, we are dedicated in creating an unforgettable
            experience with meticulous attention to detail, with an immersive experience that engages all the senses.
          </p>
        </Reveal>
      </section>

      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`section svc-detail ${i % 2 ? "svc-detail--flip section--cream" : "section--green"}`}
        >
          <Reveal effect={i % 2 ? "right" : "left"} className="svc-detail__media">
            <img src={s.image} alt="" loading="lazy" />
          </Reveal>
          <Reveal effect={i % 2 ? "left" : "right"} className="svc-detail__text">
            <span className="kicker">0{i + 1} / 04</span>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            <p className="kicker">Content</p>
            <ul className="tilde-list">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        </section>
      ))}

      <section className="section section--gold cta">
        <Reveal effect="left" className="cta__head">
          <span className="tilde" aria-hidden="true">~</span>
          <h2>
            Curious?
            <br />
            Send us a message.
          </h2>
        </Reveal>
        <Reveal effect="right" className="cta__form">
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}

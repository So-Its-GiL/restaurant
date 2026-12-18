import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

const approach = [
  ["Designing concepts that embody the spirit of hospitality", "\u201CWe are ladies and gentlemen, serving ladies and gentlemen.\u201D We ensure that at every step of the way, we incorporate the spirit of hospitality to our clients whilst keeping their guests' experience at heart."],
  ["Experience-driven concepts", "We approach every project with the perspective of a seasoned restaurateur as our expertise extends beyond theory and into practice, bringing a wealth of operational expertise and industry know-how to every concept we craft."],
  ["Unveiling the potential for greatness in every space", "We believe that every space has the potential to be extraordinary. Sure, we create extraordinary brands and concepts, but we are always looking to unlock creative new ways for our clients to get the most out of their investments."],
  ["Your personal chef and bartender, in a bird's eye view", "Our love for food and drinks drives us to create innovative concepts that are not only delicious but also memorable, highlighting our expertise and seasoned taste buds for a menu that resonates with our clients' vision."],
  ["When we feel the positive vibes, we give exceptional results", "A harmonious team produces harmonious experiences as we make sure that all our stakeholders from our team members, partners, and clients are all well taken care of."],
];

const values = [
  ["Hospitality", "We believe in creating an environment that is welcoming and approachable to everyone, making sure that all our clients feel at home."],
  ["Expertise & Professionalism", "We provide innovative and creative solutions to our clients, ensuring that their visions are brought to life with our deep understanding of the industry."],
  ["Humility", "We recognize the importance of staying grounded and continuously learning and improving, even as we become experts in our field."],
  ["Creativity and Inspiration", "We encourage a fun and creative approach to our work, inspired by the diverse cultures and cuisines around the world."],
  ["Fun", "We believe in adding an element of fun and enjoyment to our work, which translates to our client's experiences."],
];

export default function About() {
  return (
    <>
      <PageHero title="About Us" image="/img/live/story4.webp">
        <p className="page-hero__lead">
          año, aside from the amalgamation of our founder&apos;s name, means &ldquo;form&rdquo; in Filipino. As
          restaurant and bar consultants, we take this meaning seriously, aiming to create concepts that are expertly
          crafted with the highest level of form, hospitality, humility, and professionalism.
        </p>
      </PageHero>

      <section className="section section--cream founder">
        <Reveal effect="left" className="founder__photo">
          {site.founderPhoto ? (
            <img src={site.founderPhoto} alt="Jespher Millano, founder of año" />
          ) : (
            <div className="monogram" aria-hidden="true">
              <span>JM</span>
            </div>
          )}
        </Reveal>
        <Reveal effect="right" className="founder__text">
          <p className="kicker">Founder</p>
          <h2>Jespher Millano</h2>
          <p>
            Immersing myself for 12 years in the F&amp;B profession has given me a holistic view of the industry, leading
            me to the path of being a Food &amp; Beverage Consultant with a passion for creating unique and unforgettable
            dining experiences. My expertise lies in turning restaurant ideas into tangible, high-quality concepts that
            are backed by extensive research and a deep understanding of the hospitality and restaurant &amp; bar
            industry.
          </p>
          <p>
            I hold a Master of Science degree in Restaurant Management and Concepts Creation from Institut Paul Bocuse in
            Lyon, as well as certificates from École Hôtelière de Lausanne in Switzerland and Alain Ducasse Education in
            France. I&apos;ve had the privilege of working as an F&amp;B consultant under LEVELS Studio in Kuala Lumpur,
            where I helped create bespoke concepts for clients across the Middle East, Southeast Asia, and Greater China,
            paving the way to where I am now.
          </p>
          <p>
            Prior to my work as a consultant, I was part of the pre-opening team for a hotel and school hybrid in the
            Philippines as a Sous Chef and Program Manager. I&apos;ve also worked in the kitchen brigade of a fine-dining
            Michelin-star restaurant in Paris and a 5-star luxury hotel in New Orleans, Louisiana, USA. I have also been a
            sustainability consultant for restaurants, keeping an earthy mind while injecting the sustainability aspect
            into my projects. I&apos;m an alumnus of Enderun Colleges in Taguig, Philippines, where I earned my
            Bachelor&apos;s Degree in International Hospitality Management with a focus on Culinary Arts.
          </p>
          <p>
            With my extensive experience and passion for the industry, I&apos;m committed to helping my clients bring
            their restaurant ideas to life, and to creating dining experiences that are truly unforgettable.
          </p>
          <ul className="creds">
            <li>Institut Paul Bocuse</li>
            <li>École Hôtelière de Lausanne</li>
            <li>Alain Ducasse Education</li>
            <li>LEVELS Studio</li>
            <li>Enderun Colleges</li>
          </ul>
        </Reveal>
      </section>

      <section className="section section--green approach">
        <div className="approach__head">
          <Reveal effect="left">
            <h2>Our Approach</h2>
          </Reveal>
          <Reveal effect="right" className="approach__img">
            <img src="/img/crops/about-approach.webp" alt="Resort lounge designed around the guest experience" loading="lazy" />
          </Reveal>
        </div>
        <ol className="approach__list">
          {approach.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 80}>
              <span className="approach__num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section section--cream values">
        <Reveal>
          <h2 className="center">Core Values</h2>
          <span className="tilde center" aria-hidden="true">~</span>
        </Reveal>
        <div className="values__grid">
          {values.map(([t, d], i) => (
            <Reveal key={t} className="value" effect="zoom" delay={i * 90}>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

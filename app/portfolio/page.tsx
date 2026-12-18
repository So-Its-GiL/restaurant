import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PortfolioBrowser from "@/components/PortfolioBrowser";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Our Portfolio" };

export default function Portfolio() {
  return (
    <>
      <PageHero title="Our Portfolio" image="/img/live/slide3.webp" short />
      <PortfolioBrowser />
      <section className="section section--gold other-works">
        <Reveal effect="zoom">
          <span className="tilde center" aria-hidden="true">~</span>
          <h2 className="center">Other Works</h2>
          <p className="center">
            Explore my portfolio and discover the exciting projects I&apos;ve worked on both as an independent consultant
            and during my time with another consulting company. While some of my previous works are not publicly
            available, I&apos;m happy to discuss them in more detail and share my insights with you. Simply contact us to
            learn more.
          </p>
          <div className="center">
            <Link href="/contact/" className="btn">Contact us</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

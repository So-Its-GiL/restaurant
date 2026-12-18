import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import Socials from "@/components/Socials";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <section className="contact">
      <Reveal effect="left" className="contact__card">
        <div className="contact__card-bg" style={{ backgroundImage: "url(/img/crops/contact.webp)" }} aria-hidden="true" />
        <div className="contact__card-body">
          <p>Or you may contact us through these other channels, we are looking forward to welcoming you!</p>
          <dl>
            <dt>Email</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            <dt>Phone</dt>
            <dd><a href={site.phoneHref}>{site.phone}</a></dd>
            <dt>Address</dt>
            <dd>{site.address}</dd>
          </dl>
          <Socials />
        </div>
      </Reveal>
      <Reveal effect="right" className="contact__form">
        <h1>Let&apos;s Talk</h1>
        <p className="kicker">and do something amazing</p>
        <ContactForm />
      </Reveal>
    </section>
  );
}

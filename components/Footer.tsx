import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about/">About us</Link></li>
            <li><Link href="/services/">Services</Link></li>
            <li><Link href="/portfolio/">Portfolio</Link></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4><Link href="/contact/">Contact us</Link></h4>
          <ul className="footer__contact">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
          </ul>
          <Socials />
        </div>
        <div className="footer__col footer__brand">
          <Logo size="md" tone="cream" />
        </div>
      </div>
      <p className="footer__legal">
        Copyright © {new Date().getFullYear()} año Restaurant &amp; Bar Consulting. All rights reserved.
      </p>
    </footer>
  );
}

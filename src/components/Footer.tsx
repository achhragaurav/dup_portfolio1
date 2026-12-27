import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig, navigation } from "@/data/siteConfig";
import { services } from "@/data/services";
import { Availability, CopyEmail, StartButton, Burst } from "./Shared";

export function Footer() {
  return (
    <footer className="wrap footer">
      <div className="footer-grid grid">
        <div className="footer-contact flex flex-col items-start">
          <Availability />
          <a className="footer-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}<ArrowUpRight size={32} aria-hidden />
          </a>
          <StartButton className="dark" />
        </div>
        <div>
          <h2 className="mono">Site</h2>
          {navigation.map(({ name, id }) => <a href={`#${id}`} key={id}>{name}</a>)}
        </div>
        <div>
          <h2 className="mono">Services</h2>
          {services.map(({ id, name }) => <a href={`#${id}`} key={id}>{name}</a>)}
        </div>
        <div>
          <h2 className="mono">Social</h2>
          {siteConfig.socials.map(({ name, url }) => (
            <a href={url} key={url} rel="noreferrer" target="_blank">{name} <ArrowUpRight size={14} aria-hidden /></a>
          ))}
        </div>
      </div>
      <div className="footer-mark" aria-hidden>
        <svg viewBox="0 0 960 187" fill="currentColor">
          <text x="-3" y="161" textLength="937" lengthAdjust="spacingAndGlyphs">{siteConfig.name}</text>
        </svg>
        <Burst />
      </div>
      <div className="footer-base flex flex-wrap items-center justify-between">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span className="tabular-nums">{siteConfig.projectCount} projects delivered</span>
        <Link href="/privacy-policy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <div className="footer-copy"><CopyEmail /></div>
        <a href="#top" className="inline-flex items-center gap-2">Back to top <ArrowUp aria-hidden size={15} /></a>
      </div>
    </footer>
  );
}

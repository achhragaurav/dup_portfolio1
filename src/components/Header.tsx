"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "@/data/services";
import { navigation, siteConfig } from "@/data/siteConfig";
import { Availability, CopyEmail, StartButton } from "./Shared";

function Brand() {
  return (
    <Link className="brand inline-flex items-center" href="/" aria-label={siteConfig.name + " home"}>
      <svg aria-hidden viewBox="0 0 44 28" width="43" height="28" fill="currentColor">
        <path d="M0 26 13 2h8L8 26H0Zm11.5 0 13-24 5.8 11.6L36 2h8L30.45 27l-5.84-11.53L19.1 26Z" />
      </svg>
      {siteConfig.name}
    </Link>
  );
}

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const section = usePathname().split("/")[1];

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const links = navigation.map(({ id, name }) => (
    <Link key={id} href={`/${id}`} onClick={close} aria-current={section === id ? "page" : undefined}>
      {name}<ArrowDownRight className="drawer-only" size={21} aria-hidden />
    </Link>
  ));

  return (
    <header className="masthead">
      <div className="wrap header-inner flex items-center justify-between">
        <Brand />
        <div className="header-contact flex flex-col items-start">
          <Availability />
          <CopyEmail />
        </div>
        <nav aria-label="Main" className="primary-nav flex items-center">
          {links.map(link => link.key !== "services" ? link : (
            <div key="services" className="service-menu">
              {link}
              <div className="service-dropdown">
                {services.map(({ id, name }) => (
                  <Link key={id} href={`/services#${id}`}>{name}<ArrowDownRight size={16} /></Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <StartButton className="dark header-button" label="Let’s talk" />
          <button className="drawer-only open-menu" aria-label="Open menu" aria-haspopup="dialog"
            aria-controls="mobile-menu" onClick={() => drawer.current?.showModal()}>
            <span /><span />
          </button>
        </div>
      </div>
      <dialog ref={drawer} id="mobile-menu" className="mobile-menu" aria-label="Menu"
        onClick={e => { if (e.currentTarget === e.target) close(); }}>
        <div className="menu-panel">
          <div className="flex items-center justify-between">
            <Availability />
            <button aria-label="Close menu" onClick={close} className="open-menu"><X aria-hidden size={20} /></button>
          </div>
          <nav aria-label="Mobile" className="menu-links">{links}</nav>
          <div className="flex flex-col items-start gap-6">
            <StartButton beforeOpen={close} />
            <CopyEmail />
          </div>
        </div>
      </dialog>
    </header>
  );
}

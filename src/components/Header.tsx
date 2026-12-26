"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, X } from "lucide-react";
import { navigation, siteConfig } from "@/data/siteConfig";
import { Availability, CopyEmail, StartButton } from "./Shared";

function Brand() {
  return (
    <a className="brand inline-flex items-center" href="#top" aria-label={siteConfig.name + " home"}>
      <svg aria-hidden viewBox="0 0 44 28" width="43" height="28" fill="currentColor">
        <path d="M0 26 13 2h8L8 26H0Zm11.5 0 13-24 5.8 11.6L36 2h8L30.45 27l-5.84-11.53L19.1 26Z" />
      </svg>
      {siteConfig.name}
    </a>
  );
}

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const [section, setSection] = useState<string>("services");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    desktop.addEventListener("change", close);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setSection(entry.target.id);
      }
    }, { rootMargin: "-22% 0px -57% 0px" });
    navigation.forEach(({ id }) => {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    });
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", close);
    };
  }, []);

  const links = navigation.map(({ id, name }) => (
    <a key={id} href={`#${id}`} onClick={close} aria-current={section === id ? "location" : undefined}>
      {name}<ArrowDownRight className="drawer-only" size={21} aria-hidden />
    </a>
  ));

  return (
    <header className="masthead">
      <div className="wrap header-inner flex items-center justify-between">
        <Brand />
        <div className="header-contact flex flex-col items-start">
          <Availability />
          <CopyEmail />
        </div>
        <nav aria-label="Main" className="primary-nav flex items-center">{links}</nav>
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

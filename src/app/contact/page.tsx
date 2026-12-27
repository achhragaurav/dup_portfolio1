import { Media } from "@/components/Media";
import { siteConfig } from "@/data/siteConfig";
import { Availability } from "@/components/Shared";
import { ContactForm } from "@/components/ContactForm";
import { RevealTitle } from "@/components/PageMotion";

export const metadata = { title: "Contact — " + siteConfig.name };

export default function Contact() {
  return <>
    <section className="wrap contact-page" id="hero">
      <div>
        <h1>Tell me about<br />the project</h1>
        <p>Put together a brief in four steps, then send it from your email app.</p>
        <span className="mono">Email</span>
        <a className="footer-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <Availability />
      </div>
      <ContactForm />
    </section>
    <section className="wrap next-steps" data-reveal>
      <div className="project-art"><Media slot="orvel" /></div>
      <div>
      <RevealTitle id="next" text="What happens next" />
      <div className="three-up">
        <div><h3>A personal reply</h3><p>I’ll read your brief and reply with any questions about the project, timing or budget.</p></div>
        <div><h3>A short call</h3><p>We’ll walk through the most important parts of your site and agree on what to tackle first.</p></div>
        <div><h3>A written quote</h3><p>You’ll get a clear scope, price and timeline to review before deciding to go ahead.</p></div>
      </div>
      </div>
    </section>
  </>;
}

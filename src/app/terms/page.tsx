import { siteConfig } from "@/data/siteConfig";

export const metadata = { title: "Terms — " + siteConfig.name };

export default function Terms() {
  return <article className="wrap policy" id="hero">
    <h1>Terms</h1>
    <h2>Portfolio</h2><p>The projects shown here are illustrative design concepts. Please get in touch before reusing artwork or project materials.</p>
    <h2>Project estimates</h2><p>Timelines are indicative. Sending an inquiry does not book a project. Scope, fees and delivery dates are agreed separately in writing.</p>
    <h2>Contact</h2><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
  </article>;
}

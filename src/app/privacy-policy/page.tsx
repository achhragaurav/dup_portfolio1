import { siteConfig } from "@/data/siteConfig";

export const metadata = { title: "Privacy — " + siteConfig.name };

export default function Privacy() {
  return <article className="wrap policy" id="hero">
    <h1>Privacy</h1>
    <h2>Project inquiries</h2>
    <p>The inquiry forms prepare a draft in your browser. Your details are passed to your email app when you open the draft. You choose whether to send it. The website does not save a copy of the form.</p>
    <h2>External services</h2>
    <p>The hosting provider may process standard request information such as your IP address. Social links open independent sites with their own privacy practices.</p>
    <h2>Questions</h2><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
  </article>;
}

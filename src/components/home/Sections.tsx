/* Native images preserve the artwork’s responsive sources. */
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
function Word({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <span className="wm">
      <span className="wd" style={{ "--d": delay } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}
function LinkArrows() {
  return (
    <>
      <svg
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
      </svg>
      <svg
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
      </svg>
    </>
  );
}
function HeroArrows() {
  return (
    <>
      <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
        <path
          d="M1 6h12M8 1l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
        ></path>
      </svg>
      <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
        <path
          d="M1 6h12M8 1l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
        ></path>
      </svg>
    </>
  );
}
export function Loader() {
  return (
    <div className="ldr" aria-hidden="true" suppressHydrationWarning>
      {/* Show the cover before the first paint while React is loading. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try {
        if (!location.hash && !sessionStorage.getItem("home-intro-seen") &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          document.currentScript.parentElement.setAttribute("data-cover", "");
        }
      } catch {}`,
        }}
      />
      <div className="ldr-top mono">
        <span className="ldr-w">
          <i></i>
          <b>DESIGN</b>
        </span>
        <span className="ldr-n tn">000</span>
      </div>
      <div className="ldr-bot">
        <div className="ldr-bar">
          <i></i>
        </div>
        <div className="ldr-word">
          <span>A</span>
          <span>s</span>
          <span>h</span>
          <span>i</span>
          <span>s</span>
          <span>h</span>
        </div>
      </div>
    </div>
  );
}

export function Navigation() {
  return (
    <header className="hd" id="hd">
      <div className="wrap hd-in">
        <span className="logo-slot" aria-hidden="true"></span>
        <div className="hd-meta">
          <span className="small">
            <span className="live"></span>
            <b>
              <span>
                Available for projects from{" "}
                <time data-availability="">
                  {new Date().toLocaleString("en-US", { month: "long" })}
                </time>
              </span>
            </b>
            <br />
            <a href="mailto:asho98375@gmail.com">asho98375@gmail.com</a>
          </span>
          <span className="small">
            <b>Website and UI/UX designer</b>
            <br />
            Working worldwide
          </span>
        </div>
        <nav className="nav" aria-label="Main">
          <Link prefetch={false} href="/works">
            Works
          </Link>
          <div className="dd" data-dd="">
            <button
              type="button"
              aria-expanded="false"
              aria-controls="dd-services"
            >
              Services
              <svg
                className="chev"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="m2 3.5 3 3 3-3"></path>
              </svg>
            </button>
            <div className="dd-p" id="dd-services" role="menu">
              <div className="dd-list">
                <Link
                  prefetch={false}
                  role="menuitem"
                  href="/services#web-design"
                  data-dd-i="0"
                >
                  <span className="dd-k mono tn">01</span>
                  <span className="dd-t">
                    <b>Web design</b>
                    <span>
                      Custom websites designed from a blank page for clarity,
                      structure and intent.
                    </span>
                  </span>
                  <span className="dd-ar" aria-hidden="true">
                    <LinkArrows />
                  </span>
                </Link>
                <Link
                  prefetch={false}
                  role="menuitem"
                  href="/services#development"
                  data-dd-i="1"
                >
                  <span className="dd-k mono tn">02</span>
                  <span className="dd-t">
                    <b>Development</b>
                    <span>
                      Pixel-perfect builds that load fast and launch with a CMS
                      you can run yourself.
                    </span>
                  </span>
                  <span className="dd-ar" aria-hidden="true">
                    <LinkArrows />
                  </span>
                </Link>
                <Link
                  prefetch={false}
                  role="menuitem"
                  href="/services#e-commerce"
                  data-dd-i="2"
                >
                  <span className="dd-k mono tn">03</span>
                  <span className="dd-t">
                    <b>E-commerce</b>
                    <span>
                      Stores that sell the product properly, from product pages
                      to checkout.
                    </span>
                  </span>
                  <span className="dd-ar" aria-hidden="true">
                    <LinkArrows />
                  </span>
                </Link>
                <Link
                  prefetch={false}
                  role="menuitem"
                  href="/services#ui-ux"
                  data-dd-i="3"
                >
                  <span className="dd-k mono tn">04</span>
                  <span className="dd-t">
                    <b>UI/UX</b>
                    <span>
                      Structure, wireframes and flows grounded in how your
                      visitors actually behave.
                    </span>
                  </span>
                  <span className="dd-ar" aria-hidden="true">
                    <LinkArrows />
                  </span>
                </Link>
                <Link
                  prefetch={false}
                  role="menuitem"
                  href="/services#care-support"
                  data-dd-i="4"
                >
                  <span className="dd-k mono tn">05</span>
                  <span className="dd-t">
                    <b>Care &amp; support</b>
                    <span>
                      Updates, speed and technical support after launch, for as
                      long as you need.
                    </span>
                  </span>
                  <span className="dd-ar" aria-hidden="true">
                    <LinkArrows />
                  </span>
                </Link>
              </div>
              <div className="dd-side">
                <div className="dd-img">
                  <img
                    src="/home/img/sv-p-websites.webp"
                    alt=""
                    loading="lazy"
                    className="on"
                  />
                  <img
                    src="/home/img/sv-p-redesign.webp"
                    alt=""
                    loading="lazy"
                    className=""
                  />
                  <img
                    src="/home/img/sv-p-ecommerce.webp"
                    alt=""
                    loading="lazy"
                    className=""
                  />
                  <img
                    src="/home/img/sv-p-brand-motion.webp"
                    alt=""
                    loading="lazy"
                    className=""
                  />
                  <img
                    src="/home/img/sv-p-care.webp"
                    alt=""
                    loading="lazy"
                    className=""
                  />
                </div>
                <div className="dd-foot">
                  <Link
                    prefetch={false}
                    href="/services"
                    className="tl"
                    role="menuitem"
                  >
                    All services
                  </Link>
                  <Link
                    prefetch={false}
                    href="/contact"
                    className="btn acc sm"
                    role="menuitem"
                  >
                    <span>Start a project</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Link prefetch={false} href="/about">
            About
          </Link>
          <Link prefetch={false} href="/contact">
            Contact
          </Link>
        </nav>
        <Link prefetch={false} className="btn acc sm" href="/contact">
          <span>Start a project</span>
          <span className="ic">
            <LinkArrows />
          </span>
        </Link>
        <button
          className="burger"
          type="button"
          aria-expanded="false"
          aria-controls="mnav"
        >
          <span>Menu</span>
          <i></i>
        </button>
      </div>
    </header>
  );
}

export function Logo() {
  return (
    <div className="logo-bar" id="logo-bar">
      <div className="wrap">
        <Link
          prefetch={false}
          className="logo"
          href="/"
          aria-label="Ashish, home"
        >
          Ashish
        </Link>
      </div>
    </div>
  );
}

export function MobileMenu() {
  return (
    <div className="mnav" id="mnav" aria-hidden="true">
      <nav className="mn-list" aria-label="Menu">
        <Link
          prefetch={false}
          className="mn-l"
          style={{ "--i": 0 } as CSSProperties}
          href="/works"
        >
          <span className="mn-t">
            <span>Works</span>
          </span>
          <sup className="tn">46</sup>
        </Link>
        <div
          className="mn-g"
          style={{ "--i": 1 } as CSSProperties}
          data-mn-g=""
        >
          <button
            type="button"
            className="mn-l"
            aria-expanded="false"
            aria-controls="mn-sv"
          >
            <span className="mn-t">
              <span>Services</span>
            </span>
            <sup className="tn">5</sup>
            <i className="mn-pl" aria-hidden="true"></i>
          </button>
          <div className="mn-sub" id="mn-sv">
            <div>
              <Link prefetch={false} href="/services#web-design">
                <img src="/home/img/sv-p-websites.webp" alt="" loading="lazy" />
                <span>Web design</span>
                <span className="mn-ar" aria-hidden="true">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
                  </svg>
                </span>
              </Link>
              <Link prefetch={false} href="/services#development">
                <img src="/home/img/sv-p-redesign.webp" alt="" loading="lazy" />
                <span>Development</span>
                <span className="mn-ar" aria-hidden="true">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
                  </svg>
                </span>
              </Link>
              <Link prefetch={false} href="/services#e-commerce">
                <img
                  src="/home/img/sv-p-ecommerce.webp"
                  alt=""
                  loading="lazy"
                />
                <span>E-commerce</span>
                <span className="mn-ar" aria-hidden="true">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
                  </svg>
                </span>
              </Link>
              <Link prefetch={false} href="/services#ui-ux">
                <img
                  src="/home/img/sv-p-brand-motion.webp"
                  alt=""
                  loading="lazy"
                />
                <span>UI/UX</span>
                <span className="mn-ar" aria-hidden="true">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
                  </svg>
                </span>
              </Link>
              <Link prefetch={false} href="/services#care-support">
                <img src="/home/img/sv-p-care.webp" alt="" loading="lazy" />
                <span>Care &amp; support</span>
                <span className="mn-ar" aria-hidden="true">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"></path>
                  </svg>
                </span>
              </Link>
              <Link prefetch={false} className="mn-all" href="/services">
                All services
              </Link>
            </div>
          </div>
        </div>
        <Link
          prefetch={false}
          className="mn-l"
          style={{ "--i": 2 } as CSSProperties}
          href="/about"
        >
          <span className="mn-t">
            <span>About</span>
          </span>
        </Link>
        <Link
          prefetch={false}
          className="mn-l"
          style={{ "--i": 3 } as CSSProperties}
          href="/contact"
        >
          <span className="mn-t">
            <span>Contact</span>
          </span>
        </Link>
      </nav>
      <div className="mn-foot">
        <Link prefetch={false} className="btn acc" href="/contact">
          <span>Start a project</span>
          <span className="ic">
            <LinkArrows />
          </span>
        </Link>
        <div className="mn-meta">
          <div>
            <span className="mono">Where</span>
            <p>
              Working with clients
              <br />
              worldwide
            </p>
          </div>
          <div>
            <span className="mono">Say hello</span>
            <p>
              <a href="mailto:asho98375@gmail.com">asho98375@gmail.com</a>
            </p>
          </div>
        </div>
        <p className="mn-bk">
          <span className="live"></span>
          <span>
            Available for projects from{" "}
            <time data-availability="">
              {new Date().toLocaleString("en-US", { month: "long" })}
            </time>
          </span>
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div className="ahw ah-x" data-ahw="">
      <section className="ah-hero" data-hero="" aria-label="Introduction">
        <div className="ah-stagebox" data-box="">
          <div className="ah-glow"></div>
          <div className="ah-haze"></div>
          <div className="ah-clip" style={{ zIndex: 2 }}>
            <h1
              className="ah-name"
              data-name=""
              aria-label="Ashish, website and UI/UX designer"
            >
              <span aria-hidden="true">A</span>
              <span aria-hidden="true">s</span>
              <span aria-hidden="true">h</span>
              <span aria-hidden="true">i</span>
              <span aria-hidden="true">s</span>
              <span aria-hidden="true">h</span>
            </h1>
            <span className="ah-tag" data-tag-o="" aria-hidden="true">
              &lt;h1&gt;
            </span>
            <span className="ah-tag" data-tag-c="" aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </div>
          <canvas
            className="ah-cut"
            width="1812"
            height="1012"
            data-cut=""
            data-turn="/home/img/ah/turn-ps/"
            role="img"
            aria-label="Flat vector illustration of Ashish, chin raised, turning his head to follow the cursor"
          ></canvas>
          <Link prefetch={false} className="ah-logo" href="/">
            <img
              className="ah-logo-av"
              src="/home/img/ah/avatar.jpg"
              alt=""
              width="34"
              height="34"
            />
            Ashish
          </Link>
          <button
            className="ah-menu"
            type="button"
            aria-label="Open menu"
            data-ah-burger=""
          >
            <i></i>
            <i></i>
          </button>
          <div className="ah-lede ah-fade" style={{ transitionDelay: ".6s" }}>
            <p className="ah-role">
              <i></i>Website &amp; UI/UX designer
            </p>
            <div className="ah-actions">
              <a className="ah-cta" href="#works">
                View my work{" "}
                <span className="ah-arw">
                  <HeroArrows />
                </span>
              </a>
              <Link prefetch={false} className="ah-link" href="/contact">
                Get in touch
              </Link>
            </div>
            <div className="ah-proof">
              <div className="ah-faces">
                <img src="/home/img/ah/av-1.jpg" alt="" />
                <img src="/home/img/ah/av-2.jpg" alt="" />
                <img src="/home/img/ah/av-3.jpg" alt="" />
                <img src="/home/img/ah/av-4.jpg" alt="" />
                <span>+12</span>
              </div>
              <p>
                Trusted by founders and
                <br />
                teams in four countries
              </p>
            </div>
          </div>
        </div>
        <aside className="ah-panel" data-panel="">
          <div className="ah-pbody">
            <p className="ah-intro">
              Hi, I&apos;m <em>Ashish</em>. I build <em>fast, modern</em>{" "}
              websites for brands, founders and creators.
            </p>
            <ul className="ah-traits">
              <li>Clean, accessible code</li>
              <li>Smooth motion</li>
              <li>Responsive on every screen</li>
            </ul>
            <div className="ah-clients ah-cv">
              <p>Résumé</p>
              <a
                className="ah-cv-card"
                href="/home/ashish-tewari-cv.pdf"
                download="Ashish-Tewari-CV.pdf"
              >
                <span className="ah-cv-tx">
                  <b>Ashish Tewari</b>
                  <span>UI/UX and web designer · Designer at Visuvate</span>
                </span>
                <span className="ah-cv-btn">
                  Download CV{" "}
                  <span className="ah-arw">
                    <HeroArrows />
                  </span>
                </span>
              </a>
              <a
                className="ah-cv-view"
                href="/home/ashish-tewari-cv.pdf"
                target="_blank"
                rel="noopener"
              >
                View PDF · 2 pages
              </a>
            </div>
            <div className="ah-pfoot">
              <div className="ah-avail">
                <p className="ah-label">
                  <i></i>Available for work
                </p>
                <p className="ah-when">
                  Freelance · from{" "}
                  <time data-availability="">
                    {new Date().toLocaleString("en-US", { month: "long" })}
                  </time>
                </p>
              </div>
            </div>
          </div>
        </aside>
        <nav className="ah-pnav" aria-label="Main">
          <Link prefetch={false} href="/works">
            Work
          </Link>
          <Link prefetch={false} href="/about">
            About
          </Link>
          <Link prefetch={false} href="/services">
            Services
          </Link>
          <Link prefetch={false} href="/contact">
            Contact
          </Link>
        </nav>
      </section>
    </div>
  );
}

export function Introduction() {
  return (
    <section className="intro" aria-labelledby="intro-h" data-trail="">
      <div className="trail" aria-hidden="true">
        <img src="/home/img/trail/wk-a-orvel.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/wk-a-upwell.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/wk-a-averleigh.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/wk-a-tubwell.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/wk-a-norholm.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/wk-a-stillroom.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/p-desk.webp" alt="" loading="lazy" />
        <img src="/home/img/trail/p-wall.webp" alt="" loading="lazy" />
      </div>
      <div className="wrap">
        <h2 className="stmt" id="intro-h">
          <span className="ln">
            <span>
              <Word delay={0}>A</Word> <Word delay={1}>website</Word>{" "}
              <Word delay={2}>is</Word> <Word delay={3}>the</Word>{" "}
              <Word delay={4}>first</Word>
            </span>
          </span>{" "}
          <span className="ln">
            <span>
              <Word delay={5}>meeting</Word> <Word delay={6}>with</Word>{" "}
              <Word delay={7}>most</Word> <Word delay={8}>of</Word>
            </span>
          </span>{" "}
          <span className="ln">
            <span>
              <Word delay={9}>your</Word> <Word delay={10}>customers.</Word>{" "}
              <span className="dim2">
                <Word delay={11}>I</Word> <Word delay={12}>make</Word>
              </span>
            </span>
          </span>{" "}
          <span className="ln">
            <span className="dim2">
              <Word delay={13}>sure</Word> <Word delay={14}>it</Word>{" "}
              <Word delay={15}>goes</Word> <Word delay={16}>well.</Word>
            </span>
          </span>
        </h2>
        <div className="plats rv" aria-label="Platforms I build on">
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"></path>
            </svg>
            Framer
            <span>
              14<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z"></path>
            </svg>
            Wix Studio
            <span>
              13<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.358 20.162c-1.186-1.07-1.532-3.316-1.038-4.944.856 1.026 2.043 1.352 3.272 1.535 1.897.283 3.76.177 5.522-.678.202-.098.388-.229.608-.36.166.473.209.95.151 1.437-.14 1.185-.738 2.1-1.688 2.794-.38.277-.782.525-1.175.787-1.205.804-1.531 1.747-1.078 3.119l.044.148a3.158 3.158 0 0 1-1.407-1.188 3.31 3.31 0 0 1-.544-1.815c-.004-.32-.004-.642-.048-.958-.106-.769-.472-1.113-1.161-1.133-.707-.02-1.267.411-1.415 1.09-.012.053-.028.104-.045.165h.002zm-5.961-4.445s3.24-1.575 6.49-1.575l2.451-7.565c.092-.366.36-.614.662-.614.302 0 .57.248.662.614l2.45 7.565c3.85 0 6.491 1.575 6.491 1.575L16.088.727C15.93.285 15.663 0 15.303 0H8.697c-.36 0-.615.285-.784.727l-5.516 14.99z"></path>
            </svg>
            Astro
            <span>
              6<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0"></path>
            </svg>
            WordPress
            <span>
              5<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"></path>
            </svg>
            Shopify
            <span>
              3<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"></path>
            </svg>
            Custom code
            <span>
              3<i> live</i>
            </span>
          </Link>
          <Link prefetch={false} href="/works">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"></path>
            </svg>
            Next.js
            <span>
              1<i> live</i>
            </span>
          </Link>
        </div>
        <div className="cols">
          <div className="rv">
            <h3>What I do</h3>
            <p>
              Websites designed from a blank page and built on the platform that
              suits you, from Wix Studio and Framer to Astro, WordPress and
              custom code.
            </p>
          </div>
          <div className="rv">
            <h3>Who it&apos;s for</h3>
            <p>
              Founders, studios and established brands across the United States,
              United Kingdom, Europe and the Middle East whose site no longer
              matches the business.
            </p>
          </div>
          <div className="rv">
            <h3>What you get</h3>
            <p>
              A site that loads fast, reads clearly on every screen and launches
              with a CMS you can run yourself.{" "}
              <a className="tl" href="#about">
                About me
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section className="works" id="works" aria-labelledby="works-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="works-h">
            <span className="ln">
              <span>
                <Word delay={0}>Selected</Word> <Word delay={1}>work</Word>
                <sup>(46)</sup>
              </span>
            </span>
          </h2>
          <div className="r rv">
            <p>
              A product case study and six recent launches, each designed from a
              blank page.
            </p>
            <Link prefetch={false} className="tl" href="/works">
              All 46 projects
            </Link>
          </div>
        </div>
        <div className="wks" data-wks="">
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>01 / 07</span>
                  <span>Case study</span>
                </div>
                <div>
                  <h3>Samay</h3>
                  <p className="mono wkc-sec">
                    iOS app for booking doctor visits in India
                  </p>
                  <p className="wkc-desc">
                    Book the right doctor and skip the waiting room: describe
                    how you feel by voice or text, get a matched doctor with a
                    reason, and know exactly when to leave home.
                  </p>
                  <ul className="wkc-tags">
                    <li>UX/UI case study</li>
                    <li>iOS</li>
                    <li>Healthcare</li>
                    <li>Figma</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">40</b>
                    <span className="mono">screens, in English and Hindi</span>
                  </div>
                  <Link prefetch={false} className="btn sm" href="/works/samay">
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </Link>
                </div>
              </div>
              <Link
                prefetch={false}
                className="wkc-img"
                href="/works/samay"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-samay.jpg"
                  srcSet="/home/img/home/wk-a-samay-800.webp 800w, /home/img/home/wk-a-samay-1100.webp 1100w, /home/img/home/wk-a-samay-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </Link>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>02 / 07</span>
                  <span>Custom code</span>
                </div>
                <div>
                  <h3>Orvel</h3>
                  <p className="mono wkc-sec">
                    Brand and digital studio, London and Lisbon
                  </p>
                  <p className="wkc-desc">
                    An independent brand and digital studio wanted a site that
                    behaves like its work: real projects, what the studio makes
                    and how to start.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>Custom code</li>
                    <li>Motion</li>
                    <li>CMS</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">6</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <Link prefetch={false} className="btn sm" href="/works/orvel">
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </Link>
                </div>
              </div>
              <Link
                prefetch={false}
                className="wkc-img"
                href="/works/orvel"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-orvel.jpg"
                  srcSet="/home/img/home/wk-a-orvel-800.webp 800w, /home/img/home/wk-a-orvel-1100.webp 1100w, /home/img/home/wk-a-orvel-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </Link>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>03 / 07</span>
                  <span>Framer</span>
                </div>
                <div>
                  <h3>Averleigh</h3>
                  <p className="mono wkc-sec">
                    Private members&apos; golf club, East Sussex
                  </p>
                  <p className="wkc-desc">
                    A members&apos; club in the High Weald, founded in 1897,
                    with a site that makes a first visit and a visiting-golf
                    request feel simple.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>Framer</li>
                    <li>Membership</li>
                    <li>Booking</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">7</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <a
                    className="btn sm"
                    href="https://ashishtewari.in/works/averleigh/"
                  >
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </a>
                </div>
              </div>
              <a
                className="wkc-img"
                href="https://ashishtewari.in/works/averleigh/"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-averleigh.jpg"
                  srcSet="/home/img/home/wk-a-averleigh-800.webp 800w, /home/img/home/wk-a-averleigh-1100.webp 1100w, /home/img/home/wk-a-averleigh-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </a>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>04 / 07</span>
                  <span>Framer</span>
                </div>
                <div>
                  <h3>Norholm Freight</h3>
                  <p className="mono wkc-sec">Freight forwarder, Felixstowe</p>
                  <p className="wkc-desc">
                    A Felixstowe freight forwarder moving containers since 1974,
                    with a site where a shipper can price a lane, check sailings
                    and follow a box.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>Framer</li>
                    <li>Quote tool</li>
                    <li>CMS</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">7</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <a
                    className="btn sm"
                    href="https://ashishtewari.in/works/norholm-freight/"
                  >
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </a>
                </div>
              </div>
              <a
                className="wkc-img"
                href="https://ashishtewari.in/works/norholm-freight/"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-norholm.jpg"
                  srcSet="/home/img/home/wk-a-norholm-800.webp 800w, /home/img/home/wk-a-norholm-1100.webp 1100w, /home/img/home/wk-a-norholm-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </a>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>05 / 07</span>
                  <span>Astro</span>
                </div>
                <div>
                  <h3>Upwell</h3>
                  <p className="mono wkc-sec">Growth agency, London</p>
                  <p className="wkc-desc">
                    A growth agency that makes the creative and buys the media
                    wanted a site that proves both at once, with real ads and
                    the result each produced.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>Astro</li>
                    <li>Video</li>
                    <li>Interaction</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">5</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <a
                    className="btn sm"
                    href="https://ashishtewari.in/works/upwell/"
                  >
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </a>
                </div>
              </div>
              <a
                className="wkc-img"
                href="https://ashishtewari.in/works/upwell/"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-upwell.jpg"
                  srcSet="/home/img/home/wk-a-upwell-800.webp 800w, /home/img/home/wk-a-upwell-1100.webp 1100w, /home/img/home/wk-a-upwell-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </a>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>06 / 07</span>
                  <span>Framer</span>
                </div>
                <div>
                  <h3>Stillroom</h3>
                  <p className="mono wkc-sec">Therapy practice, Edinburgh</p>
                  <p className="wkc-desc">
                    A therapy practice in a Georgian townhouse in Edinburgh: how
                    therapy starts, eight practitioners, fees in the open and a
                    free first call.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>Framer</li>
                    <li>Booking</li>
                    <li>Accessibility</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">8</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <a
                    className="btn sm"
                    href="https://ashishtewari.in/works/stillroom/"
                  >
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </a>
                </div>
              </div>
              <a
                className="wkc-img"
                href="https://ashishtewari.in/works/stillroom/"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-stillroom.jpg"
                  srcSet="/home/img/home/wk-a-stillroom-800.webp 800w, /home/img/home/wk-a-stillroom-1100.webp 1100w, /home/img/home/wk-a-stillroom-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </a>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
          <article className="wkc">
            <div className="wkc-in">
              <div className="wkc-tx">
                <div className="wkc-top mono tn">
                  <span>07 / 07</span>
                  <span>WordPress</span>
                </div>
                <div>
                  <h3>Tubwell</h3>
                  <p className="mono wkc-sec">
                    Dog and cat grooming studio, Portland
                  </p>
                  <p className="wkc-desc">
                    A grooming studio with a self-wash room and a small pickup
                    shop, designed to make a first booking feel easy.
                  </p>
                  <ul className="wkc-tags">
                    <li>Web design</li>
                    <li>WordPress</li>
                    <li>E-commerce</li>
                    <li>Booking</li>
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b className="tn">5</b>
                    <span className="mono">pages, designed and built</span>
                  </div>
                  <a
                    className="btn sm"
                    href="https://ashishtewari.in/works/tubwell/"
                  >
                    <span>View case study</span>
                    <span className="ic">
                      <LinkArrows />
                    </span>
                  </a>
                </div>
              </div>
              <a
                className="wkc-img"
                href="https://ashishtewari.in/works/tubwell/"
                data-cur="View case"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/home/img/wk-a-tubwell.jpg"
                  srcSet="/home/img/home/wk-a-tubwell-800.webp 800w, /home/img/home/wk-a-tubwell-1100.webp 1100w, /home/img/home/wk-a-tubwell-1400.webp 1400w"
                  sizes="(max-width: 900px) 92vw, 56vw"
                  alt=""
                  loading="lazy"
                />
              </a>
              <span className="wkc-dim" aria-hidden="true"></span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="svc" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="svc-h">
            <span className="ln">
              <span>
                <Word delay={0}>Five</Word> <Word delay={1}>things</Word>{" "}
                <Word delay={2}>I</Word> <Word delay={3}>do</Word>{" "}
                <Word delay={4}>well</Word>
              </span>
            </span>
          </h2>
          <div className="r rv">
            <p>
              One person from the first call to launch day and after: design,
              build and support.
            </p>
            <Link prefetch={false} className="tl" href="/services">
              All services
            </Link>
          </div>
        </div>
        <div className="ix-wrap">
          <div className="ix" data-ix="">
            <span className="ix-hl" aria-hidden="true"></span>
            <Link
              prefetch={false}
              className="ix-r"
              href="/services#web-design"
              data-i="0"
            >
              <span className="k tn">01</span>
              <img
                className="th"
                src="/home/img/sv-p-websites.webp"
                alt=""
                loading="lazy"
              />
              <h3>Web design</h3>
              <p>
                Custom websites designed from a blank page for clarity,
                structure and intent.
              </p>
            </Link>
            <Link
              prefetch={false}
              className="ix-r"
              href="/services#development"
              data-i="1"
            >
              <span className="k tn">02</span>
              <img
                className="th"
                src="/home/img/sv-p-redesign.webp"
                alt=""
                loading="lazy"
              />
              <h3>Development</h3>
              <p>
                Pixel-perfect builds that load fast and launch with a CMS you
                can run yourself.
              </p>
            </Link>
            <Link
              prefetch={false}
              className="ix-r"
              href="/services#ui-ux"
              data-i="2"
            >
              <span className="k tn">03</span>
              <img
                className="th"
                src="/home/img/sv-p-brand-motion.webp"
                alt=""
                loading="lazy"
              />
              <h3>UI/UX</h3>
              <p>
                Structure, wireframes and flows grounded in how your visitors
                actually behave.
              </p>
            </Link>
            <Link
              prefetch={false}
              className="ix-r"
              href="/services#e-commerce"
              data-i="3"
            >
              <span className="k tn">04</span>
              <img
                className="th"
                src="/home/img/sv-p-ecommerce.webp"
                alt=""
                loading="lazy"
              />
              <h3>E-commerce</h3>
              <p>
                Stores that sell the product properly, from product pages to
                checkout.
              </p>
            </Link>
            <Link
              prefetch={false}
              className="ix-r"
              href="/services#care-support"
              data-i="4"
            >
              <span className="k tn">05</span>
              <img
                className="th"
                src="/home/img/sv-p-care.webp"
                alt=""
                loading="lazy"
              />
              <h3>Care &amp; support</h3>
              <p>
                Updates, speed and technical support after launch, for as long
                as you need.
              </p>
            </Link>
          </div>
          <div className="dock" aria-hidden="true">
            <img
              src="/home/img/sv-p-websites.webp"
              alt=""
              loading="lazy"
              className="on"
            />
            <img
              src="/home/img/sv-p-redesign.webp"
              alt=""
              loading="lazy"
              className=""
            />
            <img
              src="/home/img/sv-p-brand-motion.webp"
              alt=""
              loading="lazy"
              className=""
            />
            <img
              src="/home/img/sv-p-ecommerce.webp"
              alt=""
              loading="lazy"
              className=""
            />
            <img
              src="/home/img/sv-p-care.webp"
              alt=""
              loading="lazy"
              className=""
            />
            <span className="mono" data-dock-n="">
              01 / 05
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="proc" aria-labelledby="ap-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="ap-h">
            <span className="ln">
              <span>
                <Word delay={0}>Six</Word> <Word delay={1}>weeks,</Word>{" "}
                <Word delay={2}>first</Word> <Word delay={3}>call</Word>{" "}
                <Word delay={4}>to</Word> <Word delay={5}>launch</Word>
              </span>
            </span>
          </h2>
          <div className="r rv">
            <p>
              A typical website. Stores and larger builds are scoped in the
              first week.
            </p>
          </div>
        </div>
        <div className="bento2" data-bento="">
          <article className="b2 b2-ph b2-1">
            <img src="/home/img/pr-discover.jpg" alt="" loading="lazy" />
            <span className="mono tn b2-m">
              01 <span>Week 1</span>
            </span>
            <div>
              <h3>Discover</h3>
              <p>
                Clear goals, your audience and your brand voice, set down before
                a single pixel moves.
              </p>
            </div>
          </article>
          <article className="b2 b2-tx b2-2">
            <span className="mono tn b2-m">
              02 <span>Weeks 2 to 3</span>
            </span>
            <div>
              <h3>Design</h3>
              <p>
                Every layout mobile first, every page and state, reviewed with
                you in the browser.
              </p>
            </div>
          </article>
          <article className="b2 b2-tx b2-3">
            <span className="mono tn b2-m">
              03 <span>Weeks 3 to 5</span>
            </span>
            <div>
              <h3>Build</h3>
              <p>
                Pixel-perfect and fast, on the platform that suits you, with a
                CMS you can update.
              </p>
            </div>
          </article>
          <article className="b2 b2-ph b2-4">
            <img src="/home/img/pr-launch.jpg" alt="" loading="lazy" />
            <span className="mono tn b2-m">
              04 <span>Week 6</span>
            </span>
            <div>
              <h3>Launch &amp; grow</h3>
              <p>
                A calm launch day, then updates and support so the site keeps up
                as you grow.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="me" id="about" aria-labelledby="me-h">
      <div className="wrap me-in">
        <figure className="me-ph rv">
          <img
            src="/home/img/p-steps.jpg"
            alt="Ashish in his design studio"
            loading="lazy"
          />
        </figure>
        <div className="me-tx">
          <h2 className="h2" id="me-h">
            <span className="ln">
              <span>
                <Word delay={0}>I&apos;m</Word> <Word delay={1}>Ashish.</Word>
              </span>
            </span>{" "}
            <span className="ln">
              <span className="dim2">
                <Word delay={2}>I</Word> <Word delay={3}>care</Word>{" "}
                <Word delay={4}>about</Word> <Word delay={5}>the</Word>
              </span>
            </span>{" "}
            <span className="ln">
              <span className="dim2">
                <Word delay={6}>details</Word> <Word delay={7}>nobody</Word>{" "}
                <Word delay={8}>notices</Word>
              </span>
            </span>{" "}
            <span className="ln">
              <span className="dim2">
                <Word delay={9}>until</Word>{" "}
                <Word delay={10}>they&apos;re</Word>{" "}
                <Word delay={11}>wrong.</Word>
              </span>
            </span>
          </h2>
          <p className="lead rv">
            I work with clients across the United States, United Kingdom, Europe
            and the Middle East, taking each site from the first conversation to
            launch and beyond. A design is complete only when it works as
            beautifully as it looks: fast, fluid and reliable.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Resume() {
  return (
    <section className="cv" id="resume" aria-labelledby="cv-h">
      <div className="wrap shead">
        <h2 className="h2" id="cv-h">
          <span className="ln">
            <span>
              <Word delay={0}>My</Word> <Word delay={1}>résumé</Word>
            </span>
          </span>
        </h2>
        <div className="r rv">
          <p>
            The short version: experience, education and tools, on two pages.
          </p>
        </div>
      </div>
      <div className="wrap cv-in">
        <div className="cv-card rv">
          <div>
            <p className="mono">Ashish Tewari</p>
            <p className="cv-role">
              UI/UX and web designer, building client websites and digital
              products end to end.
            </p>
          </div>
          <div className="cv-act">
            <a
              className="btn acc"
              href="/home/ashish-tewari-cv.pdf"
              download="Ashish-Tewari-CV.pdf"
            >
              <span>Download CV</span>
              <span className="ic">
                <LinkArrows />
              </span>
            </a>
            <a
              className="tl"
              href="/home/ashish-tewari-cv.pdf"
              target="_blank"
              rel="noopener"
            >
              View in browser
            </a>
          </div>
          <p className="mono cv-meta">PDF · 2 pages · Noida, India</p>
        </div>
        <dl className="cv-list">
          <div className="rv">
            <dt className="mono">Now</dt>
            <dd>
              <b>Designer, Visuvate</b>
              <span className="mono">2025 – present</span>
              <p>
                End-to-end UI/UX and websites for client projects, from
                wireframes and Framer prototypes to responsive, production-ready
                builds.
              </p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Before</dt>
            <dd>
              <b>Graphic design intern, Visuvate</b>
              <span className="mono">2024</span>
              <p>
                Social posts, banners and motion graphics for reels and ads, in
                line with brand guidelines.
              </p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Education</dt>
            <dd>
              <b>B.Tech, Electrical Engineering</b>
              <span className="mono">2021 – 2025</span>
              <p>JSS Academy of Technical Education, Noida.</p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Tools</dt>
            <dd>
              <ul className="cv-tools">
                <li>Figma</li>
                <li>Framer</li>
                <li>WordPress</li>
                <li>Wix Studio</li>
                <li>HTML/CSS</li>
                <li>Photoshop</li>
                <li>Illustrator</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="faq" aria-labelledby="faq-h">
      <div className="wrap faq-in">
        <div>
          <h2 className="h2" id="faq-h">
            <span className="ln">
              <span>
                <Word delay={0}>Questions,</Word>{" "}
                <Word delay={1}>answered</Word>
              </span>
            </span>
          </h2>
          <div className="faq-card rv">
            <img src="/home/img/p-snap.jpg" alt="" loading="lazy" />
            <div>
              <p>
                Still deciding? Write a few lines about your project and
                I&apos;ll reply with an honest recommendation.
              </p>
              <a className="tl" href="mailto:asho98375@gmail.com">
                Write to me
              </a>
            </div>
          </div>
        </div>
        <div className="acc" data-acc="">
          <div className="acc-i open">
            <button
              className="acc-b"
              type="button"
              aria-expanded="true"
              aria-controls="faq-0"
              id="faq-b-0"
            >
              How do I get started?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-0"
              role="region"
              aria-labelledby="faq-b-0"
            >
              <div>
                <p>
                  Write to me with a few lines about your project and I&apos;ll
                  reply by email or WhatsApp, whichever you prefer.
                </p>
              </div>
            </div>
          </div>
          <div className="acc-i">
            <button
              className="acc-b"
              type="button"
              aria-expanded="false"
              aria-controls="faq-1"
              id="faq-b-1"
            >
              How involved do I need to be during the project?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-1"
              aria-hidden="true"
              role="region"
              aria-labelledby="faq-b-1"
            >
              <div>
                <p>
                  You only need to share your content, preferences and feedback
                  at important stages. I handle the complete design,
                  development, testing and launch.
                </p>
              </div>
            </div>
          </div>
          <div className="acc-i">
            <button
              className="acc-b"
              type="button"
              aria-expanded="false"
              aria-controls="faq-2"
              id="faq-b-2"
            >
              How long does it take to build a website?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-2"
              aria-hidden="true"
              role="region"
              aria-labelledby="faq-b-2"
            >
              <div>
                <p>
                  Most websites are completed within 2 to 6 weeks, depending on
                  the number of pages, design direction and required features.
                </p>
              </div>
            </div>
          </div>
          <div className="acc-i">
            <button
              className="acc-b"
              type="button"
              aria-expanded="false"
              aria-controls="faq-3"
              id="faq-b-3"
            >
              Do you provide support after launch?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-3"
              aria-hidden="true"
              role="region"
              aria-labelledby="faq-b-3"
            >
              <div>
                <p>
                  Yes. I offer post-launch maintenance, content updates and
                  technical support so your website keeps performing well.
                </p>
              </div>
            </div>
          </div>
          <div className="acc-i">
            <button
              className="acc-b"
              type="button"
              aria-expanded="false"
              aria-controls="faq-4"
              id="faq-b-4"
            >
              Do you build responsive and e-commerce websites?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-4"
              aria-hidden="true"
              role="region"
              aria-labelledby="faq-b-4"
            >
              <div>
                <p>
                  Absolutely. Every site I build is fully responsive, and I also
                  develop complete stores with payment integration and custom
                  product layouts.
                </p>
              </div>
            </div>
          </div>
          <div className="acc-i">
            <button
              className="acc-b"
              type="button"
              aria-expanded="false"
              aria-controls="faq-5"
              id="faq-b-5"
            >
              Do you work with international clients?
              <span className="pm" aria-hidden="true"></span>
            </button>
            <div
              className="acc-p"
              id="faq-5"
              aria-hidden="true"
              role="region"
              aria-labelledby="faq-b-5"
            >
              <div>
                <p>
                  Yes, most of my work is international: the United States,
                  United Kingdom, Europe, the Middle East and beyond, across
                  time zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="closing" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cl-t">
          <h2 className="h2" id="cta-h">
            <span className="ln">
              <span>
                <Word delay={0}>Your</Word> <Word delay={1}>next</Word>{" "}
                <Word delay={2}>website</Word>
              </span>
            </span>{" "}
            <span className="ln">
              <span>
                <Word delay={3}>starts</Word> <Word delay={4}>with</Word>
              </span>
            </span>{" "}
            <span className="ln">
              <span>
                <em>
                  <Word delay={5}>one</Word> <Word delay={6}>short</Word>{" "}
                  <Word delay={7}>email.</Word>
                </em>
              </span>
            </span>
          </h2>
          <div className="row">
            <a className="btn acc" href="mailto:asho98375@gmail.com">
              <span>Write to me</span>
              <span className="ic">
                <LinkArrows />
              </span>
            </a>
            <span className="mono">
              <span className="live"></span>
              <b style={{ color: "#fff" }}>
                <span>
                  Available for projects from{" "}
                  <time data-availability="">
                    {new Date().toLocaleString("en-US", { month: "long" })}
                  </time>
                </span>
              </b>
              <br />
              asho98375@gmail.com
            </span>
          </div>
        </div>
        <div className="cl-i" data-grin="">
          <img
            src="/home/img/p-face.jpg"
            alt="Illustration of Ashish looking at you, on a warm orange backdrop"
            loading="lazy"
            width="1100"
            height="1100"
          />
          <img
            className="cl-grin"
            src="/home/img/p-grin.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width="1100"
            height="1100"
          />
        </div>
      </div>
    </section>
  );
}

export function HomeFooter() {
  return (
    <footer className="ft" data-ft="">
      <div className="ft-in">
        <div className="wrap">
          <div className="ft-grid">
            <div className="ft-mail">
              <span className="mono">Say hello</span>
              <a href="mailto:asho98375@gmail.com" className="ft-big">
                asho98375@gmail.com
                <span className="ft-big-ar" aria-hidden="true">
                  <LinkArrows />
                </span>
              </a>
              <div className="ft-now">
                <p>
                  <span className="live"></span>
                  <span>
                    Available for projects from{" "}
                    <time data-availability="">
                      {new Date().toLocaleString("en-US", { month: "long" })}
                    </time>
                  </span>
                </p>
                <p className="mono">Working with clients worldwide</p>
              </div>
            </div>
            <nav className="ft-links" aria-label="Footer">
              <div>
                <h4 aria-level={2}>Site</h4>
                <ul>
                  <li>
                    <Link prefetch={false} href="/works">
                      Works
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/about">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/contact">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 aria-level={2}>Services</h4>
                <ul>
                  <li>
                    <Link prefetch={false} href="/services#web-design">
                      Web design
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/services#development">
                      Development
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/services#e-commerce">
                      E-commerce
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/services#ui-ux">
                      UI/UX
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/services#care-support">
                      Care &amp; support
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 aria-level={2}>Follow</h4>
                <ul>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/ashishtewari02/"
                      target="_blank"
                      rel="noopener"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="ft-word" aria-hidden="true" data-word="">
            <span className="fwc">
              <span>A</span>
            </span>
            <span className="fwc">
              <span>s</span>
            </span>
            <span className="fwc">
              <span>h</span>
            </span>
            <span className="fwc">
              <span>i</span>
            </span>
            <span className="fwc">
              <span>s</span>
            </span>
            <span className="fwc">
              <span>h</span>
            </span>
          </p>
          <div className="ft-bot">
            <span>© 2026 Ashish Tewari. Website and UI/UX design.</span>
            <nav aria-label="Legal">
              <Link prefetch={false} href="/privacy-policy">
                Privacy
              </Link>
              <Link prefetch={false} href="/terms">
                Terms
              </Link>
              <button type="button" className="ft-top-btn" data-top="">
                Back to top <span aria-hidden="true">↑</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Cursor() {
  return (
    <div className="cur" aria-hidden="true">
      <span></span>
    </div>
  );
}

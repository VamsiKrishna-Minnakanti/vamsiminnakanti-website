import ContactForm from './contact-form';
import { ProfileOverview, ProfileSections } from './profile-sections';
import { links, writing } from './portfolio-links';

const navigation = [
  ['#work', 'Work'],
  ['#strengths', 'Strengths'],
  ['#ai', 'AI & Writing'],
  ['#about', 'About'],
  ['#expertise', 'Expertise'],
  ...(writing.length ? [['#writing', 'Writing']] : []),
  ['#contact', 'Contact'],
];

function Navigation({ label }) {
  return <nav aria-label={label}>{navigation.map(([href, text]) => <a key={href} href={href}>{text}</a>)}</nav>;
}

function ProfileLinks() {
  return (
    <>
      {links.email && <a className="text-link" href={`mailto:${links.email}`}>Email me</a>}
      {links.resume && <a className="text-link" href={links.resume}>Résumé</a>}
      {links.github && <a className="text-link" href={links.github}>GitHub</a>}
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <span id="top" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header>
        <div className="wrap">
          <a className="brand" href="#top">Vamsi Minnakanti</a>
          <Navigation label="Main navigation" />
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="name">
          <div className="wrap profile-hero">
            <div>
              <h1 id="name">Vamsi Krishna Minnakanti</h1>
              <p className="meta">Lead Mobile Engineer · Mobile Architect <span>· Building AI-powered mobile applications</span></p>
              <p className="lede">A strong individual contributor who can step into any application, understand it fast, and own it end to end.</p>
              <div className="profile-copy">
                <p>I am a mobile specialist with <strong>11 years in IT</strong> across retail, healthcare, and financial services. Give me a new codebase, a new domain, or a new platform problem — I ramp up quickly, find the real constraints, and ship production-quality work.</p>
                <p>My depth is mobile architecture: how an app manages state, stays reliable when connectivity drops, protects transaction integrity, and evolves safely across releases. <strong>AI is already part of that work</strong> — I use AI daily to build mobile applications, and I integrate AI capabilities directly into the mobile products I ship: intelligent features, agentic workflows, and AI platforms, engineered with the same production discipline. I write about all of it on LinkedIn.</p>
              </div>
              <div className="actions">
                <a className="button" href="#work">View case studies</a>
                <a className="button secondary" href="#contact">Get in touch</a>
                <ProfileLinks />
              </div>
              <div className="roles-card">
                <span className="k">Individual Contributor · Mobile Architect · AI Integration</span>
                <p><strong>Hands-on by choice.</strong> I work as a <strong>Lead Mobile Engineer</strong> who still writes the code — designing architecture, building features, integrating AI into the product, and carrying it all through release. That combination of depth and delivery is what I bring to a team.</p>
              </div>
              <p className="meta">Dallas–Fort Worth, Texas · US Central Time</p>
            </div>
            <div>
              <ProfileOverview />
            </div>
          </div>
        </section>
        <section id="work">
          <div className="wrap">
            <h2>Selected work</h2>
            <div className="case-list">
              <article className="case">
                <div className="case-copy">
                  <h3>Checkout across payments, offers, and fulfillment</h3>
                  <p>A checkout flow has to stay consistent when a customer changes fulfillment, applies an offer, or uses more than one payment method.</p>
                  <p><strong>My work.</strong> I worked on EBT/SNAP split payments, pickup and delivery switching, and age verification. My rebate work spanned Android, iOS, and backend APIs, including eligibility, offer clipping, and purchase analytics.</p>
                </div>
              </article>
              <article className="case">
                <div className="case-copy">
                  <h3>Offline-first point of sale and self-checkout</h3>
                  <p>Store checkout has to recover from intermittent connectivity and peripheral failures while preserving transaction state.</p>
                  <p><strong>My work.</strong> I helped architect local persistence, background synchronization, retries, and duplicate prevention for point of sale and self-checkout. I integrated payment terminals, barcode scanners, and printers and worked on U.S. and Canadian tax and promotion rules.</p>
                </div>
              </article>
              <article className="case">
                <div className="case-copy">
                  <h3>Native same-day delivery</h3>
                  <p>Adding same-day delivery meant supporting a new fulfillment path alongside pickup and standard delivery in the same mobile shopping experience.</p>
                  <p><strong>My work.</strong> I architected mobile cart and checkout fulfillment with reusable Jetpack Compose components, supporting the introduction of same-day delivery.</p>
                </div>
              </article>
              <article className="case">
                <div className="case-copy">
                  <h3>Platform reliability and vaccine scheduling</h3>
                  <p>The mobile platform supported healthcare workflows across pharmacy, prescription benefits, and specialty care.</p>
                  <p><strong>My work.</strong> As a mobile platform subject matter expert, I reviewed changes across teams and contributed to Android platform upgrades, SDK compatibility, release controls, and stability improvements. For the pharmacy app, I engineered Android vaccine scheduling from eligibility and location search through booking, rescheduling, and cancellation.</p>
                </div>
              </article>
            </div>
            <figure className="diagram">
              <figcaption>Offline checkout recovery, simplified.</figcaption>
              <img src="/checkout-flow.svg" alt="Record the transaction locally, retry when connectivity returns, and synchronize without duplicate records." width={480} height={240} />
            </figure>
          </div>
        </section>
        <ProfileSections skills={
          <div>
              <ul className="stack">
                <li><strong>Mobile</strong> · Kotlin, Jetpack Compose, Swift, SwiftUI, Flutter, React Native</li><li><strong>Architecture</strong> · Modularization, state machines, offline synchronization, SDK integration</li><li><strong>Reliability</strong> · Firebase, New Relic, LaunchDarkly, staged rollouts</li>
              </ul>
          </div>
        } />
        {writing.length > 0 && (
          <section id="writing">
            <div className="wrap">
              <h2>Writing</h2>
              <ul className="stack">
                {writing.map(({ title, url, summary }) => (
                  <li key={url}><a href={url}>{title}</a><p>{summary}</p></li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <section id="contact">
          <div className="wrap split">
            <h2>Let’s connect</h2>
            <div>
              <p>Conversations about mobile platforms in retail and healthcare, AI-powered mobile products and AI integration, agentic AI, and speaking or writing are welcome.</p>
              <div className="actions">
                <a className="text-link" href={links.linkedin}>Find me on LinkedIn <span aria-hidden="true">↗</span></a>
                <ProfileLinks />
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>Vamsi Krishna Minnakanti</span>
          <Navigation label="Footer navigation" />
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}

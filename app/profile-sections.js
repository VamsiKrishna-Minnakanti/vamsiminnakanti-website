import { links } from './portfolio-links';

export function ProfileOverview() {
  return (
    <>
      <h2 className="impact">Profile at a Glance</h2>
      <div className="impact-grid">
        <div className="stat">
          <div className="num">11<em> yrs</em></div>
          <div className="lab">Experience in IT</div>
          <p>More than a decade of hands-on mobile engineering — from Android developer to Lead Mobile Engineer and Mobile Architect.</p>
        </div>
        <div className="stat">
          <div className="num">Any<em> app</em></div>
          <div className="lab">Any application, any stage</div>
          <p>Consumer apps, in-store systems, and platform work — new builds, mature products, and hard production problems alike.</p>
        </div>
        <div className="stat">
          <div className="num">Android<em> + iOS</em></div>
          <div className="lab">Mobile specialist</div>
          <p>Deep native Android expertise in Kotlin and Jetpack Compose — with the architectural range to lead iOS and cross-platform delivery to the same production standard.</p>
        </div>
        <div className="stat">
          <div className="num">Mobile<em> + AI</em></div>
          <div className="lab">AI experience in practice</div>
          <p>Already building with AI and integrating AI into mobile applications — AI features in the product, agentic workflows, and AI-assisted engineering in daily delivery.</p>
        </div>
      </div>

      <div className="contrib">
        <p className="sec-kicker">How I contribute</p>
        <div className="contrib-grid">
          <div className="ccard">
            <span className="tag">Individual contributor</span>
            <h3>I still write the code</h3>
            <p>End-to-end ownership of retail commerce applications — the complete application, not one feature slice — architected and shipped natively on Android and iOS, not just designed on a whiteboard.</p>
          </div>
          <div className="ccard">
            <span className="tag">Mobile architect</span>
            <h3>Architecture that survives production</h3>
            <p>State machines, offline synchronization, duplicate prevention, staged rollouts, and release validation — designed for the moment a workflow gets interrupted.</p>
          </div>
          <div className="ccard">
            <span className="tag">AI integration &amp; writer</span>
            <h3>AI built into mobile, not bolted on</h3>
            <p>I integrate AI capabilities into mobile applications — intelligent, helpful features designed for real devices, real networks, and real users — and I publish a daily LinkedIn series sharing that production experience with other engineers.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export function ProfileSections({ skills }) {
  return (
    <>
      <section className="block" id="strengths">
        <div className="wrap">
          <h2 className="sec">A Strong Individual Contributor</h2>
          <p className="sec-intro">No two applications fail the same way twice — but the engineers who thrive on any team share the same habits. <strong>These are mine, and they transfer to any application I join.</strong></p>
          <div className="grid2">
            <div className="panel">
              <h3>Any application, any stage</h3>
              <p>I have worked across <strong>consumer commerce apps, point-of-sale and self-checkout systems, and healthcare platforms</strong> — from greenfield builds to long-lived production apps at scale. The domain changes; the engineering discipline does not.</p>
              <p>Drop me into an unfamiliar codebase and I will map its architecture, find its risky seams, and start contributing real, reviewed, shipped work quickly.</p>
            </div>
            <div className="panel">
              <h3>End-to-end ownership</h3>
              <p>I own work from design to release: architecture, implementation, testing strategy, analytics, rollout, and what happens after it ships. <strong>A feature is not done when the code merges — it is done when it survives production.</strong></p>
              <p>That ownership is why teams trust me with the flows that cannot fail quietly: payments, fulfillment, scheduling, and updates.</p>
            </div>
            <div className="panel">
              <h3>Connectivity &amp; recovery</h3>
              <p>Real users do not have perfect networks. I design for <strong>intermittent connectivity</strong> — local persistence, background synchronization, careful retries, and duplicate prevention — so an app keeps working offline and recovers cleanly when the connection returns.</p>
              <p>A dropped connection should be an inconvenience, never a lost transaction or a corrupted state.</p>
            </div>
            <div className="panel">
              <h3>State &amp; transaction integrity</h3>
              <p>Most serious mobile bugs are state bugs. I model complex workflows as <strong>explicit state machines</strong> — checkout with split payments, fulfillment switching mid-order, interrupted sessions — so every transition is deliberate, testable, and recoverable.</p>
              <p>When money, medication, or a customer&rsquo;s time is on the line, &ldquo;probably consistent&rdquo; is not good enough.</p>
            </div>
          </div>
          <div className="callout">
            <p><span className="ck">What this means for a hiring team</span>You get one engineer who can architect it, build it, and stand behind it in production — across Android and iOS, in whatever application your team is building next.</p>
          </div>
        </div>
      </section>

      <section className="block" id="ai">
        <div className="wrap">
          <h2 className="sec">AI for Mobile: Already in My Work</h2>
          <p className="sec-intro">AI is not something I am learning on the side — <strong>it is already how I build, and what I build.</strong> I use AI every day to develop mobile applications, and I integrate AI capabilities directly into mobile products, so users get smarter, faster, more helpful experiences on the devices they already carry. For a hiring team, that means a mobile architect who can deliver AI features in production — not just prototype them.</p>
          <div className="grid3">
            <div className="panel">
              <p className="pk">AI Integration · Mobile Apps</p>
              <h3>AI features inside the application</h3>
              <p>I integrate AI directly into Android and iOS applications — <strong>intelligent search and recommendations, conversational assistance, image and text understanding, smart personalization, and contextual help</strong> inside real user flows.</p>
              <p>Done the mobile way: designed for latency, battery, privacy, and intermittent connectivity, with sensible fallbacks when a model or a network is unavailable — so the app stays useful, not fragile.</p>
            </div>
            <div className="panel">
              <p className="pk">Building With AI</p>
              <h3>AI in my daily engineering workflow</h3>
              <p>I build mobile applications with AI as part of my daily practice — <strong>architecture design, code generation and review, testing, debugging, and documentation</strong> — using AI tools and agents to move faster while keeping the production bar high.</p>
              <p>The judgment stays human: I verify output, test the edge cases, and own what ships. AI accelerates the work; it does not replace the engineering discipline behind it.</p>
            </div>
            <div className="panel">
              <p className="pk">Agentic AI &amp; AI Platforms</p>
              <h3>Agents that finish the job</h3>
              <p>I build and integrate <strong>agentic workflows for real operational work</strong> — agent orchestration, secure tool execution, and authorization boundaries — with the harder question built in: how do you know an agent actually completed the work it claims it did?</p>
              <p>Verification, evaluation, guardrails, human approval where the stakes demand it, and recovery from incomplete or failed actions. AI as an engineered system, not a demo.</p>
            </div>
          </div>
          <div className="callout">
            <p><span className="ck">What this means for a hiring team</span>You get a Lead Mobile Engineer who already ships AI in mobile: AI features integrated into the product, AI used daily to build it, and agentic workflows engineered to production standard — across Android and iOS.</p>
          </div>
          <div className="callout">
            <p><span className="ck">Sharing the practice — &ldquo;Engineering Beyond the Screen&rdquo;</span>My daily LinkedIn series for engineers who ship to production, drawn from real work: mission-critical mobile architecture · Commerce transaction integrity · Distributed and offline-first systems · Production reliability and release engineering · Agentic AI for operational workflows. Each post takes one real scenario — a checkout that changes mid-flight, a release that looks green but is not, an agent that says &ldquo;done&rdquo; too early — and works through how a production engineer should handle it. <a href={links.linkedin} target="_blank" rel="noopener noreferrer">Follow the series on LinkedIn &rarr;</a></p>
          </div>
        </div>
      </section>

      <section className="block" id="about">
        <div className="wrap">
          <h2 className="sec">About</h2>
          <div className="about-grid">
            <div className="about-left">
              <h3>I build mobile systems that hold up in production.</h3>
              <p>I&rsquo;m a Lead Mobile Engineer and Mobile Architect based in Dallas–Fort Worth, with 11 years of experience in IT across retail, healthcare, and financial services. <strong>Android is my core strength — deep, native expertise in Kotlin, Jetpack Compose, and modern Android architecture — and I bring that same ownership and craft to iOS and cross-platform delivery, leading the complete mobile experience from architecture to production release.</strong></p>
              <p>My foundation is Android development — native, hands-on, production Android — and everything since has been built on it. From there I grew into a senior individual contributor role that combines hands-on engineering with architecture. In retail commerce, my focus is the retail application end to end — I can step into any part of it and own the whole application, not just a single flow. In store systems, I worked on consumer mobile, point-of-sale, and self-checkout, including hardware integration with PIN pads and barcode scanners, and MDM-managed releases that keep store devices updated safely and on schedule. In healthcare, I did both — platform engineering and end-to-end development. I built complete pharmacy, benefits, and specialty healthcare experiences end to end, from architecture and feature development to release, and I also owned the platform work that kept them current and safe: Android platform upgrades, SDK compatibility, security remediation, and safe, controlled releases.</p>
              <p>I&rsquo;m particularly interested in what happens when a workflow is interrupted. A customer changes fulfillment midway through checkout. A device loses its connection during a sale. An app needs to deliver a critical update. Those are the situations that shape how I design state, recovery, observability, and rollout controls — and they are exactly the principles I apply when I integrate AI into mobile applications and build agentic workflows: verify the result, handle the failure, never trust a &ldquo;done&rdquo; you have not checked.</p>
              <p className="quote">&ldquo;Design for the interruption — the changed fulfillment, the dropped connection, the critical update. That&rsquo;s where a system proves itself.&rdquo;</p>
            </div>
            <div>
              <p className="sec-kicker">Career arc · 11 years in IT</p>
              <div className="timeline">
                <div className="titem">
                  <span className="tk">Retail Commerce + AI</span>
                  <h4>Lead Mobile Engineer &amp; Mobile Architect</h4>
                  <p>Hands-on contributor owning retail commerce applications end to end — the complete application, architected and shipped natively across Android and iOS. Building with AI daily, integrating AI into mobile applications, and writing about agentic AI in production.</p>
                </div>
                <div className="titem">
                  <span className="tk">Retail Store Systems</span>
                  <h4>Mobile &amp; Store Systems Engineer</h4>
                  <p>Offline-first point of sale and self-checkout for U.S. and Canadian stores — local persistence, sync, recovery, hardware integration with PIN pads, payment terminals, and barcode scanners, and MDM-managed releases across store devices.</p>
                </div>
                <div className="titem">
                  <span className="tk">Healthcare Platforms</span>
                  <h4>Senior Mobile Engineer · Platform Engineering &amp; End-to-End Development</h4>
                  <p><strong>Both sides of the work — platform engineering and end-to-end development.</strong> I built complete healthcare applications end to end across pharmacy, benefits, and specialty care — from architecture and feature development through testing and release — and I also owned the platform engineering behind them: Android platform upgrades, app-store policy compliance, SDK compatibility, security remediation, in-app update controls, same-day delivery, and appointment scheduling.</p>
                </div>
                <div className="titem foundation">
                  <span className="tk">Foundation · Android Developer</span>
                  <h4>Android Developer — The Foundation Everything Is Built On</h4>
                  <p><strong>This is my foundation, and it is still my strongest base.</strong> I started as a native Android Developer — building, debugging, and shipping real apps in Java and Kotlin, learning the platform from the inside out: lifecycles, threading, performance, local storage, networking, and releases to real devices. That hands-on Android foundation is what everything since stands on — the architecture, the iOS and cross-platform work, and the AI I integrate into mobile today. I did not move away from it. I built up from it, and the contributor mindset it taught me never left.</p>
                </div>
              </div>
            </div>
          </div>
          {skills}
        </div>
      </section>

      <section className="block" id="expertise">
        <div className="wrap">
          <h2 className="sec">Technical Expertise</h2>
          <p className="sec-intro">Depth in Android first — with the architecture, commerce, store-systems, reliability, and hands-on AI integration experience to ship safely on any team.</p>
          <div className="exp-grid">
            <div className="exp-card">
              <h3>Mobile Engineering</h3>
              <ul>
                <li>Android · Kotlin · Java</li>
                <li>Jetpack Compose</li>
                <li>Coroutines and Flow</li>
                <li>iOS · Swift · SwiftUI</li>
                <li>Flutter · React Native</li>
              </ul>
            </div>
            <div className="exp-card">
              <h3>Mobile Architecture</h3>
              <ul>
                <li>Modular application design</li>
                <li>MVVM and MVI</li>
                <li>State machines</li>
                <li>Offline synchronization</li>
                <li>Scalable, testable architecture</li>
              </ul>
            </div>
            <div className="exp-card">
              <h3>Retail Commerce — End to End</h3>
              <ul>
                <li>End-to-end retail application ownership</li>
                <li>Cart and checkout</li>
                <li>Split-tender payments</li>
                <li>Promotions · rebate eligibility</li>
                <li>Fulfillment and order tracking</li>
              </ul>
            </div>
            <div className="exp-card">
              <h3>Store Systems &amp; Connectivity</h3>
              <ul>
                <li>Point of sale · self-checkout kiosks</li>
                <li>PIN pads · payment terminals</li>
                <li>Barcode scanners · receipt printers · handheld devices</li>
                <li>MDM-managed releases &amp; device updates</li>
                <li>Local persistence and recovery</li>
              </ul>
            </div>
            <div className="exp-card">
              <h3>AI &amp; Agentic Systems</h3>
              <ul>
                <li>AI integration in mobile applications</li>
                <li>AI-assisted mobile development workflow</li>
                <li>Agent orchestration · secure tool execution</li>
                <li>Authorization boundaries &amp; guardrails</li>
                <li>Agent evaluation, verification &amp; recovery</li>
              </ul>
            </div>
            <div className="exp-card">
              <h3>Production Reliability</h3>
              <ul>
                <li>Crash reporting · performance monitoring</li>
                <li>Feature flags · staged rollouts</li>
                <li>Analytics instrumentation</li>
                <li>In-app updates · release validation</li>
              </ul>
            </div>
          </div>
          <div className="chips" aria-label="Domains">
            <span className="chip">Retail Commerce</span>
            <span className="chip">Store Systems</span>
            <span className="chip">Healthcare Platforms</span>
            <span className="chip">Pharmacy</span>
            <span className="chip">Benefits</span>
            <span className="chip">Specialty Care</span>
            <span className="chip">AI Integration</span>
            <span className="chip">Agentic AI</span>
          </div>
        </div>
      </section>
    </>
  );
}

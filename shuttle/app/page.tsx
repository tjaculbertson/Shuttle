import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="issue-strip">
        <div className="issue-strip-inner">
          <span>Shuttle &nbsp;·&nbsp; Vol. II &nbsp;·&nbsp; Issue 05 &nbsp;·&nbsp; <b>May 13, 2026</b></span>
          <span>Cohort engine refreshed weekly &nbsp;·&nbsp; 142 logistics · 318 agencies · 207 law · 184 accounting</span>
        </div>
      </div>

      <header className="topbar">
        <div className="topbar-inner">
          <div className="row">
            <Link href="/" className="wordmark">Shuttle<span className="dot">.</span></Link>
          </div>
          <nav className="topnav">
            <Link href="/" className="active">Product</Link>
            <Link href="#problem">The thesis</Link>
            <Link href="/dashboard">For agencies</Link>
            <Link href="#problem">Method</Link>
          </nav>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <Link className="btn" href="/dashboard">Sign in</Link>
            <Link className="btn primary" href="/assessment">Build your free profile</Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div>
              <div className="eyebrow hero-eyebrow">
                The thesis <span className="sep">/</span> Why most businesses run their stack blind
              </div>
              <h1 className="h-hero">Finally know if your <em>tech stack</em> is holding you back.</h1>
              <p className="sub">Shuttle builds your living tech stack profile — then shows you exactly how you compare to businesses like yours.</p>
              <div className="hero-ctas">
                <Link className="btn primary" href="/assessment">Build your free profile <span className="arrow"></span></Link>
                <Link className="btn" href="#problem">See how it works</Link>
              </div>
              <div className="hero-meta">
                <span className="pulse-wrap"><span className="pulse"></span> Refreshed weekly</span>
                <span>4 min to your first profile</span>
                <span>No credit card</span>
              </div>
            </div>

            <aside className="stack-preview">
              <div className="preview-head">
                <div className="name">Meridian Creative</div>
                <div className="mono" style={{ fontSize: "10.5px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-3)" }}>Sample profile</div>
              </div>
              <div className="preview-row"><span className="lbl">Industry</span><span className="val">Marketing agency · 18 people</span></div>
              <div className="preview-row"><span className="lbl">Tools tracked</span><span className="val">11 across 6 categories</span></div>
              <div className="preview-row"><span className="lbl">Segment rank</span><span className="val">44th percentile of 318</span></div>
              <div className="preview-row"><span className="lbl">Gaps identified</span><span className="val warn">3 · 2 critical</span></div>
              <div className="preview-row"><span className="lbl">Stack health</span><span className="val good">+ 4 vs. last month</span></div>
              <div className="preview-score">
                <div className="score-ring"><span>62</span></div>
                <div className="copy">
                  <div className="l">Stack score</div>
                  <div className="v">Operating below segment median.</div>
                </div>
              </div>
              <div className="preview-foot">
                <span>Cohort: Marketing agencies, 15–25 ppl</span>
                <span>Live</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pillars">
        <div className="pillars-inner">
          <article className="pillar">
            <div className="num">01</div>
            <h3>Instant clarity.</h3>
            <p>See your full stack organized by function — CRM, finance, project management, communication — in minutes, not quarters. No spreadsheets.</p>
            <span className="icon-dot">11 categories · auto-detected</span>
          </article>
          <article className="pillar">
            <div className="num">02</div>
            <h3>Gap identification.</h3>
            <p>Know what&apos;s missing, what&apos;s wrong, and what to fix first. Each gap carries a confidence level and a recommended next step.</p>
            <span className="icon-dot">Ranked by cost of inaction</span>
          </article>
          <article className="pillar">
            <div className="num">03</div>
            <h3>Benchmark against peers.</h3>
            <p>See how similar businesses are actually running their technology — the tools, the spend, the coverage — in a live, weekly-refreshed cohort.</p>
            <span className="icon-dot">Cohorts of 100–400 peers</span>
          </article>
        </div>
      </section>

      <section className="proof">
        <div className="proof-inner">
          <div>Join <span className="count">340+ marketing agencies, law firms, and professional-services businesses</span> who&apos;ve built their Shuttle profile.</div>
          <div className="proof-logos">
            <span className="logo-mark">Meridian</span>
            <span className="logo-mark">North &amp; Co.</span>
            <span className="logo-mark">Halden Law</span>
            <span className="logo-mark">Beacon CPA</span>
          </div>
        </div>
      </section>

      <section className="problem" id="problem">
        <div className="container">
          <div className="problem-head">
            <div className="eyebrow">The problem with software decisions</div>
            <h2 className="h-display" style={{ marginTop: "14px" }}>Most stacks are built one panicked purchase at a time.</h2>
            <p className="deck" style={{ marginTop: "16px", maxWidth: "60ch" }}>Buying business software is broken in ways that look small in the moment and compound for years. Shuttle exists because nobody else is telling businesses the truth about their stack.</p>
          </div>
          <div className="problem-cols">
            <div className="col problem-col">
              <h4>The status quo</h4>
              <h2>Pay-to-play reviews. Vendor-driven decisions. Regret on a delay.</h2>
              <div className="stat-row"><div className="stat">60%</div><div className="text">of businesses report regretting at least one software purchase in the last 24 months — usually within 90 days of signing.</div></div>
              <div className="stat-row"><div className="stat">$14k</div><div className="text">average annual waste from overlapping tools at companies with fewer than 50 employees. <b>Almost none of them know it.</b></div></div>
              <div className="stat-row"><div className="stat">3.4×</div><div className="text">the rate at which review sites surface the vendor that paid most, not the vendor that fits — across the four largest comparison platforms.</div></div>
              <div className="stat-row"><div className="stat">0</div><div className="text">independent ways for a 20-person business to see what comparable businesses actually run. The benchmark report has not been invented for them.</div></div>
            </div>
            <div className="vrule"></div>
            <div className="col solution">
              <h4>How Shuttle fixes it</h4>
              <h2>One living profile of your stack — measured against your real peers, every week.</h2>
              <div className="check"><div className="mark"></div><div><b>Your stack, on the record.</b><span>A single canonical inventory of every tool your business depends on, organized by function and kept current automatically.</span></div></div>
              <div className="check"><div className="mark"></div><div><b>Benchmarks against your real peers.</b><span>Not &ldquo;industry averages.&rdquo; A live cohort of businesses your size, in your category, refreshed weekly.</span></div></div>
              <div className="check"><div className="mark"></div><div><b>Gaps ranked by cost of inaction.</b><span>Three critical gaps, three watch items, three opportunities — each with a recommended next step and an owner.</span></div></div>
              <div className="check"><div className="mark"></div><div><b>Independent. No paid placements. Ever.</b><span>Shuttle does not take vendor money to surface tools. The cohort decides what gets recommended.</span></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container">
          <div className="closing-row">
            <h2>Find out where you stand. <em>In four minutes.</em></h2>
            <div>
              <div className="closing-ctas">
                <Link className="btn primary" href="/assessment">Build your free profile <span className="arrow"></span></Link>
                <Link className="btn" href="/dashboard">See a sample dashboard</Link>
              </div>
              <div className="micro">No credit card · 6 questions · ~4 minutes</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="foot-inner">
          <div className="foot-left">
            <div className="wordmark">Shuttle<span className="dot">.</span></div>
            <p className="foot-tag">The living intelligence layer between your business and its technology.</p>
          </div>
          <div className="foot-links">
            <Link href="#">About</Link>
            <Link href="#">Method</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 SHUTTLE · CONFIDENTIAL ADVISORY DATA</span>
          <span>BUILT IN COLUMBUS, OH</span>
        </div>
      </footer>
    </>
  );
}
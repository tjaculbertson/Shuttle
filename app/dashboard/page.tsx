import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./dashboard.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: "Shuttle — Dashboard",
};

export default function DashboardPage() {
  return (
    <div
      className={`dash ${geist.variable} ${geistMono.variable} ${newsreader.variable}`}
    >


      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="row">
            <a href="/" className="wordmark">Shuttle<span className="dot">.</span></a>
          </div>
          <div className="row" style={{justifyContent: 'center', gap: '10px'}}>
            <button className="org-pill">
              <span className="swatch">M</span>
              <span><b style={{color: 'var(--ink)', fontWeight: '500'}}>Meridian Creative</b> <span style={{color: 'var(--ink-3)'}}>· Toronto</span></span>
              <span className="chev">▼</span>
            </button>
          </div>
          <div className="row" style={{justifyContent: 'flex-end', gap: '10px'}}>
            <button className="icon-btn" title="Search">⌕</button>
            <button className="icon-btn" title="Notifications" style={{position: 'relative'}}>
              ◔
              <span style={{position: 'absolute', top: '5px', right: '5px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--clay)'}}></span>
            </button>
            <div className="avatar">JK</div>
          </div>
        </div>
      </header>

      {/* Mobile-only org + nav strip */}
      <div className="mobile-nav">
        <div className="org-row">
          <span className="swatch">M</span>
          <div className="org-name"><b style={{color: 'var(--ink)', fontWeight: '500'}}>Meridian Creative</b> <span>· Toronto</span></div>
        </div>
        <div className="scroller" role="tablist">
          <a href="#" className="active">My stack <span className="badge">11</span></a>
          <a href="#" className="amber">Gap analysis <span className="badge">3</span></a>
          <a href="#">Benchmarks</a>
          <a href="#">Recommendations <span className="badge">5</span></a>
          <a href="#">Similar businesses</a>
          <a href="#">Trending tools</a>
          <a href="#">Stack alerts <span className="badge">2</span></a>
          <a href="#">Settings</a>
          <a href="#">Upgrade to Pro</a>
        </div>
      </div>

      <div className="shell">
        {/* Sidebar */}
        <aside className="side">
          <div className="group">
            <div className="group-title">Overview</div>
            <ul>
              <li><a href="#" className="active">My stack <span className="dot-count">11</span></a></li>
              <li><a href="#" className="amber">Gap analysis <span className="dot-count">3</span></a></li>
              <li><a href="#">Benchmarks</a></li>
              <li><a href="#">Recommendations <span className="dot-count">5</span></a></li>
            </ul>
          </div>
          <div className="group">
            <div className="group-title">Segment</div>
            <ul>
              <li><a href="#">Similar businesses</a></li>
              <li><a href="#">Trending tools</a></li>
              <li><a href="#">Stack alerts <span className="dot-count">2</span></a></li>
            </ul>
          </div>
          <div className="group">
            <div className="group-title">Account</div>
            <ul>
              <li><a href="#">Settings</a></li>
              <li><a href="#">Upgrade to Pro</a></li>
            </ul>
          </div>

          <div className="upgrade">
            <div className="l">Shuttle Pro</div>
            <div className="h">Renewal alerts, vendor intel, peer interviews.</div>
            <p>Unlocks deep recommendations and contract-renewal monitoring for your top 10 tools.</p>
            <button className="btn dark">Upgrade — $49 / mo</button>
          </div>
        </aside>

        {/* Main */}
        <main className="main">
          {/* Head */}
          <div className="main-head">
            <div>
              <div className="eyebrow">My stack <span className="sep">/</span> Meridian Creative <span className="sep">/</span> Toronto</div>
              <h1>Where you stand, <em>this week.</em></h1>
            </div>
            <div className="right">
              <b>Refreshed May 13, 2026 · 04:12 ET</b>
              318 peers in cohort · next refresh in 4 days
            </div>
          </div>

          {/* Metric cards */}
          <div className="metrics">
            <div className="metric">
              <div className="l">Stack score</div>
              <div className="ring-row">
                <div className="small-ring"><span>62</span></div>
                <div>
                  <div className="v" style={{fontSize: '18px', lineHeight: '1.2', margin: '0', color: 'var(--ink-3)'}}>of 100</div>
                  <div className="v-sub" style={{marginTop: '6px'}}><b>+4</b> since last month</div>
                </div>
              </div>
              <div className="v-sub">Segment median <b>71</b></div>
            </div>

            <div className="metric">
              <div className="l">Segment rank</div>
              <div className="v">44<span style={{fontFamily: 'var(--sans)', fontSize: '14px', color: 'var(--ink-3)', letterSpacing: '0'}}>th percentile</span></div>
              <div className="pct-mini">
                <div className="fill" style={{width: '44%', background: 'var(--ink)'}}></div>
                <div className="you" style={{left: '44%', background: 'var(--teal)'}}></div>
              </div>
              <div className="v-sub">Cohort of <b>318 agencies</b>, 15–25 ppl</div>
            </div>

            <div className="metric">
              <div className="l">Tools tracked</div>
              <div className="v">11</div>
              <div className="v-sub" style={{marginTop: '16px'}}>Across <b>6 categories</b> · 2 added this month</div>
            </div>

            <div className="metric">
              <div className="l">Gaps identified</div>
              <div className="v amber">3</div>
              <div className="v-sub" style={{marginTop: '16px'}}><b style={{color: 'var(--clay)'}}>2 critical</b> · 1 watch</div>
            </div>
          </div>

          {/* Insight strip */}
          <div className="insight">
            <div className="lead">
              <b>You're missing a client portal</b> — 71% of agencies your size use one. It's your top gap, with the highest correlation to retention in your segment.
            </div>
            <a href="#" className="cta">See recommendation <span className="arrow"></span></a>
          </div>

          {/* Two columns: current stack + gaps */}
          <div className="two">
            <div>
              <div className="section-head">
                <h2>Current stack.</h2>
                <span className="kicker">11 tools · 6 categories</span>
              </div>
              <div className="stack-grid">
                <div className="stack-cell">
                  <div className="cat">CRM</div>
                  <div className="tools">
                    <span className="tool"><span className="swatch" style={{background: '#FF7A59'}}>H</span>HubSpot</span>
                  </div>
                  <div className="meta">Owner · Lia K. · since 2023</div>
                </div>
                <div className="stack-cell">
                  <div className="cat">Project management</div>
                  <div className="tools">
                    <span className="tool"><span className="swatch" style={{background: '#F06A6A'}}>A</span>Asana</span>
                  </div>
                  <div className="meta">Owner · Theo R. · 14 active projects</div>
                </div>
                <div className="stack-cell">
                  <div className="cat">Finance</div>
                  <div className="tools">
                    <span className="tool"><span className="swatch" style={{background: '#2CA01C'}}>Q</span>QuickBooks</span>
                    <span className="tool"><span className="swatch" style={{background: '#635BFF'}}>S</span>Stripe</span>
                  </div>
                  <div className="meta">Owner · Devon P. · reconciled weekly</div>
                </div>
                <div className="stack-cell">
                  <div className="cat">Client portal</div>
                  <div className="tools"><span className="missing">⚠ Not set up</span></div>
                  <div className="meta">Top gap · see recommendations</div>
                </div>
                <div className="stack-cell">
                  <div className="cat">Communication</div>
                  <div className="tools">
                    <span className="tool"><span className="swatch" style={{background: '#4A154B'}}>S</span>Slack</span>
                    <span className="tool"><span className="swatch" style={{background: '#625DF5'}}>L</span>Loom</span>
                  </div>
                  <div className="meta">Owner · Lia K.</div>
                </div>
                <div className="stack-cell">
                  <div className="cat">Reporting</div>
                  <div className="tools"><span className="missing">⚠ Not set up</span></div>
                  <div className="meta">Critical gap · data in 4 tools</div>
                </div>
              </div>
              <div className="links-row">
                <span>Auto-detected from billing, SSO and 7 product integrations.</span>
                <a href="#">Add a tool →</a>
              </div>
            </div>

            <div>
              <div className="section-head">
                <h2>Top gaps.</h2>
                <span className="kicker">Ranked by impact</span>
              </div>
              <div className="gaps">
                <div className="gap critical">
                  <div className="gap-head">
                    <div className="ttl">No client portal</div>
                    <span className="sev crit">Critical</span>
                  </div>
                  <p>71% of agencies your size use one. Top performers cite it as their #1 retention tool — segment churn is 38% lower among adopters.</p>
                  <div className="foot">
                    <span>3 recommended vendors</span>
                    <a href="#">See recommendation →</a>
                  </div>
                </div>

                <div className="gap critical">
                  <div className="gap-head">
                    <div className="ttl">No reporting layer</div>
                    <span className="sev crit">Critical</span>
                  </div>
                  <p>Your data lives in 4 separate tools with no unified view. Cohort median: a single dashboard reconciling CRM, project, and finance.</p>
                  <div className="foot">
                    <span>2 lightweight options</span>
                    <a href="#">See recommendation →</a>
                  </div>
                </div>

                <div className="gap watch">
                  <div className="gap-head">
                    <div className="ttl">No AI writing tool</div>
                    <span className="sev watch">Watch</span>
                  </div>
                  <p>58% of agencies your size adopted one in the last 6 months. Adoption is concentrated at the high end of the cohort — not yet a critical gap.</p>
                  <div className="foot">
                    <span>Revisit in 60 days</span>
                    <a href="#">Explore options →</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Benchmark section */}
          <section className="bench">
            <div className="bench-head">
              <div>
                <div className="eyebrow" style={{marginBottom: '10px'}}>Benchmarking</div>
                <h2>How you benchmark — <em>vs. similar agencies (15–25 people).</em></h2>
              </div>
              <div className="right">
                318 peers · updated weekly
              </div>
            </div>

            <div>
              <div className="bbar-row">
                <div className="l">CRM coverage <span className="sub">Deal pipeline, lifecycle</span></div>
                <div className="bbar">
                  <div className="your" style={{width: '78%'}}></div>
                  <div className="seg" style={{left: '62%'}}></div>
                  <div className="seg-cap" style={{left: '62%'}}>Seg. avg</div>
                </div>
                <div className="num">78%</div>
                <div className="rank good">p71</div>
              </div>

              <div className="bbar-row">
                <div className="l">Project management <span className="sub">Plans, tasks, capacity</span></div>
                <div className="bbar">
                  <div className="your" style={{width: '64%'}}></div>
                  <div className="seg" style={{left: '69%'}}></div>
                  <div className="seg-cap" style={{left: '69%'}}>Seg. avg</div>
                </div>
                <div className="num">64%</div>
                <div className="rank">p44</div>
              </div>

              <div className="bbar-row">
                <div className="l">Client experience tools <span className="sub">Portal, onboarding, status</span></div>
                <div className="bbar">
                  <div className="your" style={{width: '28%'}}></div>
                  <div className="seg" style={{left: '64%'}}></div>
                  <div className="seg-cap" style={{left: '64%'}}>Seg. avg</div>
                </div>
                <div className="num">28%</div>
                <div className="rank bad">p12</div>
              </div>

              <div className="bbar-row">
                <div className="l">Reporting &amp; analytics <span className="sub">Cross-tool insight</span></div>
                <div className="bbar">
                  <div className="your" style={{width: '41%'}}></div>
                  <div className="seg" style={{left: '58%'}}></div>
                  <div className="seg-cap" style={{left: '58%'}}>Seg. avg</div>
                </div>
                <div className="num">41%</div>
                <div className="rank bad">p23</div>
              </div>
            </div>

            <div className="legend">
              <span className="key"><span className="swatch teal"></span> Your coverage</span>
              <span className="key"><span className="swatch purple"></span> Segment average</span>
            </div>

            <div className="links-row" style={{marginTop: '32px'}}>
              <span>Coverage is computed from declared tools + auto-detected usage, scored against the segment's median capability set.</span>
              <a href="#">Method →</a>
            </div>
          </section>
        </main>
      </div>




    </div>
  );
}


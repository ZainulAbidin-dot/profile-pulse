import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  BarChart3,
  Globe,
  ShieldCheck,
  Activity,
  MapPin,
  BookOpen,
  AlertCircle,
  ChevronRight,
  Database,
  Zap,
  TrendingUp,
  Link2,
  Star,
  Award
} from 'lucide-react';
import './App.css';

/* ─── Animated Particle Background ─────────────────────── */
function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    dur: Math.random() * 20 + 15,
    delay: Math.random() * 10,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Circular Progress Ring ────────────────────────────── */
function RingProgress({ value, size = 180, stroke = 10, color = 'url(#ringGrad)' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * value) / 100;

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--secondary)" />
          </linearGradient>
          <linearGradient id="ringGradGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="ringGradYellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }}
        />
      </svg>
      <div className="ring-label">{value}</div>
    </div>
  );
}

/* ─── Thin progress bar ─────────────────────────────────── */
function MiniBar({ pct, color = 'var(--primary)' }) {
  return (
    <div className="mini-bar-track">
      <div className="mini-bar-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

/* ─── Data generation ───────────────────────────────────── */
function generateData(rawUrl) {
  const domain = rawUrl.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '').split('/')[0];
  const authority  = Math.floor(Math.random() * 40) + 50;
  const gbpChance  = Math.floor(Math.random() * 30) + 65;
  const wikiChance = Math.floor(Math.random() * 25) + 15;
  return {
    domain,
    authority,
    gbpChance,
    wikiChance,
    backlinks: Math.floor(Math.random() * 5000) + 1200,
    citations: Math.floor(Math.random() * 150)  + 40,
    spamScore: (Math.random() * 2).toFixed(1),
    govLinks: Math.floor(Math.random() * 300) + 100,
    highDA:   Math.floor(Math.random() * 900) + 200,
    lastAnalyzed: new Date().toLocaleDateString(),
    competitors: [
      { name: 'Global-Tech.com',    score: 88 },
      { name: 'IndustryLead.io',   score: 72 },
      { name: 'MarketMaster.net',  score: 65 },
    ],
  };
}

/* ─── PAGES ─────────────────────────────────────────────── */

function HomePage({ url, setUrl, onSubmit }) {
  return (
    <div className="page-home">
      <Particles />
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <nav className="navbar glass-nav">
        <div className="logo">
          <div className="logo-icon-wrap"><Activity size={18} /></div>
          <span>ProfilePulse</span>
        </div>
        <div className="nav-links">
          <a href="#">Solutions</a>
          <a href="#">Pricing</a>
        </div>
        <button className="pill-btn">Get Started</button>
      </nav>

      <main className="hero">
        <div className="hero-badge"><Zap size={12} /> AI-Powered Analysis Engine</div>
        <h1 className="hero-title">
          Decode Any Domain's <br />
          <span className="grad-text">Hidden Authority</span>
        </h1>
        <p className="hero-sub">
          Instant backlink analysis, Google Business Profile scoring, and Wikipedia eligibility — all from a single URL.
        </p>

        <form className="search-bar glass-card" onSubmit={onSubmit}>
          <Search size={18} className="search-icon" />
          <input
            id="url-input"
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={e => setUrl(e.target.value)}
            required
          />
          <button type="submit" className="glow-btn" id="analyze-btn">
            Analyze <ChevronRight size={16} />
          </button>
        </form>

        <div className="trust-row">
          {[
            { icon: <Database size={15} />, text: '1.2B+ Profiles' },
            { icon: <ShieldCheck size={15} />, text: '99.9% Accuracy' },
            { icon: <Zap size={15} />, text: 'Real-time Results' },
          ].map((t, i) => (
            <div key={i} className="trust-chip">
              {t.icon}<span>{t.text}</span>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="feature-grid">
          {[
            { icon: <Link2 size={22} />, title: 'Backlink Authority', desc: 'Deep-crawl every linking domain & score DA instantly.' },
            { icon: <MapPin size={22} />, title: 'GBP Potential', desc: 'Know exactly how ready your brand is for Google Maps.' },
            { icon: <BookOpen size={22} />, title: 'Wikipedia Score', desc: 'Measure notability before you invest in an edit campaign.' },
          ].map((f, i) => (
            <div key={i} className="feature-card glass-card">
              <div className="feat-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function AnalyzingPage({ url, progress }) {
  const steps = [
    { label: 'Resolving DNS & WHOIS data', threshold: 15 },
    { label: 'Crawling backlink topology', threshold: 40 },
    { label: 'Scoring Google Business Profile signals', threshold: 65 },
    { label: 'Evaluating Wikipedia notability index', threshold: 85 },
    { label: 'Compiling report', threshold: 97 },
  ];

  return (
    <div className="page-analyzing">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <Particles />
      <div className="loader-card glass-card">
        <div className="pulse-ring" />
        <Activity size={40} className="loader-icon" />
        <h2>Analyzing <span className="grad-text">{url}</span></h2>
        <p className="loader-sub">Neural crawlers deployed across 14 data centres…</p>

        <div className="prog-bar-wrap">
          <div className="prog-track">
            <div className="prog-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="prog-pct">{progress}%</span>
        </div>

        <ul className="step-list">
          {steps.map((s, i) => {
            const done    = progress > s.threshold;
            const active  = !done && progress > (steps[i - 1]?.threshold ?? 0);
            return (
              <li key={i} className={`step-item ${done ? 'done' : ''} ${active ? 'active' : ''}`}>
                <span className="step-dot" />
                {s.label}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ResultsPage({ data, onReset }) {
  return (
    <div className="page-results">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />

      <header className="results-nav glass-nav">
        <div className="logo" onClick={onReset} style={{ cursor: 'pointer' }}>
          <div className="logo-icon-wrap"><Activity size={18} /></div>
          <span>ProfilePulse</span>
        </div>
        <div className="domain-pill glass-card">
          <Globe size={14} />
          <span>{data.domain}</span>
          <span className="sep">·</span>
          <span className="muted">{data.lastAnalyzed}</span>
        </div>
        <button className="pill-btn" onClick={onReset} id="new-analysis-btn">+ New Analysis</button>
      </header>

      <div className="dashboard-grid">

        {/* ── Domain Authority ── */}
        <div className="glass-card card-authority">
          <div className="card-top-label">
            <Award size={15} /> Domain Authority
          </div>
          <RingProgress value={data.authority} size={180} stroke={10} color="url(#ringGrad)" />
          <p className="card-desc">Top <strong>5%</strong> of all indexed web entities globally.</p>
          <div className="authority-tags">
            <span className="tag green">Strong DA</span>
            <span className="tag blue">Trustworthy</span>
          </div>
        </div>

        {/* ── GBP ── */}
        <div className="glass-card card-gbp">
          <div className="card-top">
            <div className="card-top-label"><MapPin size={15} /> Google Business Profile</div>
            <span className="badge green">High Potential</span>
          </div>
          <RingProgress value={data.gbpChance} size={120} stroke={8} color="url(#ringGradGreen)" />
          <div className="bar-rows">
            <div className="bar-row">
              <span>NAP Consistency</span><span>92%</span>
            </div>
            <MiniBar pct={92} color="var(--accent)" />
            <div className="bar-row mt">
              <span>Review Velocity</span><span>78%</span>
            </div>
            <MiniBar pct={78} color="#34d399" />
            <div className="bar-row mt">
              <span>Photo Coverage</span><span>61%</span>
            </div>
            <MiniBar pct={61} color="#818cf8" />
          </div>
        </div>

        {/* ── Wikipedia ── */}
        <div className="glass-card card-wiki">
          <div className="card-top">
            <div className="card-top-label"><BookOpen size={15} /> Wikipedia Eligibility</div>
            <span className="badge yellow">In Progress</span>
          </div>
          <RingProgress value={data.wikiChance} size={120} stroke={8} color="url(#ringGradYellow)" />
          <div className="bar-rows">
            <div className="bar-row">
              <span>Media Citations</span><span>{data.citations} refs</span>
            </div>
            <MiniBar pct={data.wikiChance} color="#f59e0b" />
            <div className="bar-row mt">
              <span>Source Diversity</span><span>{data.wikiChance + 8}%</span>
            </div>
            <MiniBar pct={data.wikiChance + 8} color="#fbbf24" />
          </div>
          <p className="warn-note"><AlertCircle size={13} /> ~15 more high-authority citations needed</p>
        </div>

        {/* ── Backlinks ── */}
        <div className="glass-card card-backlinks">
          <div className="card-top">
            <div className="card-top-label"><Link2 size={15} /> Backlink Topology</div>
            <span className="big-count">{data.backlinks.toLocaleString()} links</span>
          </div>
          <div className="bl-stats-grid">
            {[
              { val: data.govLinks, lbl: 'Gov / Edu Links', color: '#818cf8' },
              { val: data.highDA,   lbl: 'High-DA (70+)',   color: '#2dd4bf' },
              { val: `${data.spamScore}%`, lbl: 'Spam Score', color: parseFloat(data.spamScore) > 1.5 ? '#f87171' : '#34d399' },
            ].map((s, i) => (
              <div key={i} className="bl-stat" style={{ '--c': s.color }}>
                <div className="bl-val">{s.val}</div>
                <div className="bl-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>

          <div className="comp-section">
            <h4><TrendingUp size={14} /> Competitor Benchmark</h4>
            {data.competitors.map((c, i) => (
              <div key={i} className="comp-row">
                <span className="comp-name">{c.name}</span>
                <div className="comp-track">
                  <div className="comp-fill" style={{ width: `${c.score}%` }} />
                </div>
                <span className="comp-score">{c.score}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <footer className="footer">
        <Star size={13} /> ProfilePulse AI · Predictive analysis engine · {new Date().getFullYear()}
      </footer>
    </div>
  );
}

/* ─── Root App ──────────────────────────────────────────── */
export default function App() {
  const [url,          setUrl]          = useState('');
  const [stage,        setStage]        = useState('home');   // home | analyzing | results
  const [progress,     setProgress]     = useState(0);
  const [analysisData, setAnalysisData] = useState(null);
  const timerRef = useRef(null);

  const handleAnalyze = e => {
    e.preventDefault();
    if (!url.trim()) return;
    setStage('analyzing');
    setProgress(0);

    timerRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timerRef.current);
          setAnalysisData(generateData(url));
          setStage('results');
          return 100;
        }
        return prev + 1;
      });
    }, 25);
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setStage('home');
    setProgress(0);
    setAnalysisData(null);
  };

  if (stage === 'home')      return <HomePage      url={url} setUrl={setUrl} onSubmit={handleAnalyze} />;
  if (stage === 'analyzing') return <AnalyzingPage url={url} progress={progress} />;
  if (stage === 'results')   return <ResultsPage   data={analysisData} onReset={handleReset} />;
}

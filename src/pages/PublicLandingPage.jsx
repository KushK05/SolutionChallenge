import { Link } from 'react-router-dom';
import { demoFlow, originalDistribution, platformMetrics, transparencyNote } from '../data/mockData';

function bucketColor(bucket) {
  if (bucket === 'Monk 1-2') return 'var(--monk-1-2)';
  if (bucket === 'Monk 3-4') return 'var(--monk-3-4)';
  if (bucket === 'Monk 5-6') return 'var(--monk-5-6)';
  if (bucket === 'Monk 7-8') return 'var(--monk-7-8)';
  return 'var(--monk-9-10)';
}

export default function PublicLandingPage() {
  return (
    <div className="public-landing">
      <header className="public-topbar">
        <div className="public-brand">DermEquity</div>
        <nav className="public-nav">
          <a className="top-link active" href="#">Research</a>
          <a className="top-link" href="#">Methodology</a>
          <a className="top-link" href="#">Fairness Scale</a>
          <Link className="button-ghost" to="/dashboard">Open Platform</Link>
        </nav>
      </header>

      <main className="public-content">
        <section className="public-hero">
          <div>
            <div className="badge badge-terracotta">Clinical AI Fairness Platform</div>
            <h1>
              Bridging the <span className="editorial-italic" style={{ color: 'var(--espresso)' }}>Fairness Gap</span> in Dermatology AI.
            </h1>
            <p style={{ maxWidth: 720, color: 'var(--mauve)', fontSize: '1.05rem', lineHeight: 1.6 }}>
              A production-oriented fairness pipeline for hackathon demos: upload dataset, detect bias with ITA +
              Monk buckets, augment underrepresented cohorts, and export transparent report cards.
            </p>

            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginTop: '1.2rem' }}>
              <Link className="button-dark" to="/dashboard">Enter Dashboard</Link>
              <Link className="button-ghost" to="/upload">Try Upload Demo</Link>
            </div>

            <div className="offline-note" style={{ marginTop: '1.1rem', maxWidth: 760 }}>
              {transparencyNote}
            </div>
          </div>

          <aside className="public-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontFamily: 'Newsreader, serif' }}>Live Audit Snapshot</h3>
              <span className="badge badge-amber">Demo</span>
            </div>

            <div className="grid-2" style={{ marginBottom: '1rem' }}>
              <div>
                <div className="label-caps">Images Uploaded</div>
                <div className="stat">{platformMetrics.totalImagesUploaded}</div>
              </div>
              <div>
                <div className="label-caps">Bias Score (Initial)</div>
                <div className="stat" style={{ color: 'var(--terracotta)' }}>{platformMetrics.biasScoreBefore.toFixed(2)}</div>
              </div>
            </div>

            <div className="preview-bars">
              {originalDistribution.map((item) => (
                <span
                  key={item.bucket}
                  title={`${item.bucket}: ${item.percent}%`}
                  style={{ background: bucketColor(item.bucket), height: `${Math.max(10, item.percent * 1.6)}px` }}
                />
              ))}
            </div>
            <p className="label-caps" style={{ marginTop: '0.75rem' }}>
              Distribution before augmentation
            </p>
          </aside>
        </section>

        <section className="grid-3" style={{ marginBottom: '1rem' }}>
          <article className="card">
            <div className="label-caps">Capability 01</div>
            <h3 style={{ margin: '0.5rem 0' }}>Upload Dataset</h3>
            <p style={{ color: 'var(--text-soft)', margin: 0 }}>
              Intake and validation for dermatology images with progress telemetry for live demos.
            </p>
          </article>
          <article className="card">
            <div className="label-caps">Capability 02</div>
            <h3 style={{ margin: '0.5rem 0' }}>Bias Audit</h3>
            <p style={{ color: 'var(--text-soft)', margin: 0 }}>
              ITA + Monk scale analysis identifies skew and underrepresented clinical cohorts.
            </p>
          </article>
          <article className="card">
            <div className="label-caps">Capability 03</div>
            <h3 style={{ margin: '0.5rem 0' }}>Fairness Reporting</h3>
            <p style={{ color: 'var(--text-soft)', margin: 0 }}>
              Exportable report cards summarize before/after fairness improvements and traceability notes.
            </p>
          </article>
        </section>

        <section>
          <h2 style={{ marginBottom: '0.35rem' }}>Core Workflow</h2>
          <p className="editorial-italic" style={{ marginTop: 0 }}>
            Upload → Audit → Analytics → Augmentation → Comparison → Report
          </p>
          <div className="public-flow">
            {demoFlow.map((step, index) => (
              <article key={step} className="public-flow-item">
                <div className="label-caps" style={{ color: 'var(--terracotta)' }}>Step {index + 1}</div>
                <h3 style={{ margin: '0.45rem 0' }}>{step}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

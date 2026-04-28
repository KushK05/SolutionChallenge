import { Link } from 'react-router-dom';
import {
  augmentedDistribution,
  originalDistribution,
  platformMetrics,
  transparencyNote,
} from '../data/mockData';

export default function DashboardPage() {
  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: '0 0 0.3rem' }}>Operational Dashboard</h1>
            <p className="editorial-italic" style={{ margin: 0 }}>
              Monitor current fairness audits, cohort balance, and report readiness.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link className="button-primary" to="/upload">New Upload</Link>
            <Link className="button-ghost" to="/report">Open Report Card</Link>
          </div>
        </div>
      </section>

      <section className="grid-3" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Active Audit ID</div>
          <h3 style={{ margin: '0.4rem 0' }}>audit-2026-04-28-01</h3>
          <div className="badge badge-success">Running</div>
        </article>

        <article className="card">
          <div className="label-caps">Bias Score Trend</div>
          <h3 style={{ margin: '0.4rem 0' }}>
            {platformMetrics.biasScoreBefore} → {platformMetrics.biasScoreAfter}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-soft)' }}>
            67% relative reduction after augmentation pass.
          </p>
        </article>

        <article className="card">
          <div className="label-caps">Synthetic Library Impact</div>
          <h3 style={{ margin: '0.4rem 0' }}>+{platformMetrics.syntheticImagesAdded} samples</h3>
          <p style={{ margin: 0, color: 'var(--text-soft)' }}>
            Injected into underrepresented Monk 7-10 cohorts.
          </p>
        </article>
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <Link className="button-dark" to="/upload">Upload New Dataset</Link>
            <Link className="button-ghost" to="/workflow">Run Audit Workflow</Link>
            <Link className="button-ghost" to="/analytics">Open Analytics Filters</Link>
            <Link className="button-ghost" to="/augmentation">Review Augmentation Results</Link>
          </div>
        </article>

        <article className="card">
          <h3 style={{ marginTop: 0 }}>Distribution Delta Snapshot</h3>
          <table>
            <thead>
              <tr>
                <th>Monk Bucket</th>
                <th>Before</th>
                <th>After</th>
              </tr>
            </thead>
            <tbody>
              {originalDistribution.map((entry) => {
                const after = augmentedDistribution.find((row) => row.bucket === entry.bucket);
                return (
                  <tr key={entry.bucket}>
                    <td>{entry.bucket}</td>
                    <td>{entry.percent}%</td>
                    <td>{after?.percent ?? entry.percent}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </article>
      </section>

      <section className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Recent Activity</h3>
        <div style={{ display: 'grid', gap: '0.55rem' }}>
          <div style={{ padding: '0.65rem', border: '1px solid var(--sand)', borderRadius: '0.55rem' }}>
            18:12 - Upload complete for 200 images from HAM10000 demo batch.
          </div>
          <div style={{ padding: '0.65rem', border: '1px solid var(--sand)', borderRadius: '0.55rem' }}>
            18:14 - ITA + Monk classification complete. Bias score recorded at 0.55.
          </div>
          <div style={{ padding: '0.65rem', border: '1px solid var(--sand)', borderRadius: '0.55rem' }}>
            18:16 - Augmentation runtime added 48 synthetic images. Score updated to 0.18.
          </div>
          <div style={{ padding: '0.65rem', border: '1px solid var(--sand)', borderRadius: '0.55rem' }}>
            18:18 - Fairness report card generated and ready for export.
          </div>
        </div>
      </section>

      <section className="offline-note">{transparencyNote}</section>
    </main>
  );
}

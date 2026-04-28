import PlaceholderButton from '../components/PlaceholderButton';
import { systemStatus, transparencyNote } from '../data/mockData';

export default function SettingsPage() {
  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: '0 0 0.35rem' }}>Settings & System Status</h1>
        <p className="editorial-italic" style={{ margin: 0 }}>
          Runtime controls and service health for the demo environment.
        </p>
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">System Status</div>
          <table style={{ marginTop: '0.6rem' }}>
            <thead>
              <tr>
                <th>Service</th>
                <th>State</th>
                <th>Latency</th>
              </tr>
            </thead>
            <tbody>
              {systemStatus.map((row) => (
                <tr key={row.service}>
                  <td>{row.service}</td>
                  <td>
                    <span className="badge badge-success">{row.state}</span>
                  </td>
                  <td>{row.latency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="card">
          <div className="label-caps">Demo Preferences</div>
          <div style={{ display: 'grid', gap: '0.8rem', marginTop: '0.7rem' }}>
            <label>
              <div className="label-caps">Default Dataset Label</div>
              <input className="input" value="HAM10000 Demo Subset" readOnly />
            </label>
            <label>
              <div className="label-caps">Audit ID Prefix</div>
              <input className="input" value="audit-2026-hack" readOnly />
            </label>
            <label>
              <div className="label-caps">Report Branding</div>
              <input className="input" value="DermEquity Clinical AI" readOnly />
            </label>
          </div>
        </article>
      </section>

      <section className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Transparency Statement</h3>
        <p style={{ color: 'var(--text-soft)' }}>{transparencyNote}</p>
      </section>

      <section style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
        <PlaceholderButton
          label="Export System Snapshot"
          variant="button-ghost"
          message="Frontend placeholder: settings snapshot export is not wired to backend yet."
        />
        <PlaceholderButton
          label="Generate Status PDF"
          variant="button-primary"
          message="Frontend placeholder: status report PDF endpoint pending backend integration."
        />
      </section>
    </main>
  );
}

import DistributionChart from '../components/DistributionChart';
import PlaceholderButton from '../components/PlaceholderButton';
import {
  augmentedDistribution,
  originalDistribution,
  platformMetrics,
  transparencyNote,
} from '../data/mockData';

export default function FairnessReportPage() {
  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: '0 0 0.25rem' }}>Fairness Report Card</h1>
            <p className="editorial-italic" style={{ margin: 0 }}>
              Phase III: Post-augmentation clinical validation summary.
            </p>
          </div>
          <span className="badge badge-success">Improved Representation</span>
        </div>
      </section>

      <section className="grid-3" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Bias Score Before</div>
          <div className="stat" style={{ color: 'var(--terracotta)' }}>{platformMetrics.biasScoreBefore}</div>
        </article>
        <article className="card">
          <div className="label-caps">Bias Score After</div>
          <div className="stat" style={{ color: 'var(--success)' }}>{platformMetrics.biasScoreAfter}</div>
        </article>
        <article className="card">
          <div className="label-caps">Synthetic Added</div>
          <div className="stat">+{platformMetrics.syntheticImagesAdded}</div>
        </article>
      </section>

      <section className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Representation Distribution</h3>
        <DistributionChart original={originalDistribution} augmented={augmentedDistribution} />
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <h3 style={{ marginTop: 0 }}>Executive Summary</h3>
          <p style={{ color: 'var(--text-soft)' }}>
            The dataset demonstrates a measurable fairness improvement after augmentation. Representation in Monk 7-10
            cohorts improved while overconcentration in Monk 1-4 was reduced.
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'var(--text-soft)' }}>
            <li>Bias delta: {(platformMetrics.biasScoreBefore - platformMetrics.biasScoreAfter).toFixed(2)} reduction</li>
            <li>Total records assessed: {platformMetrics.totalImagesUploaded}</li>
            <li>Audit policy state: Passed with cautionary note on synthetic traceability</li>
          </ul>
        </article>

        <article className="card">
          <h3 style={{ marginTop: 0 }}>Compliance Flags</h3>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <div className="badge badge-success">ITA / Monk bucket metadata included</div>
            <div className="badge badge-success">Pre/post augmentation distribution logged</div>
            <div className="badge badge-amber">Synthetic provenance references included</div>
            <div className="badge badge-terracotta">Clinical validation still required for production release</div>
          </div>
        </article>
      </section>

      <section style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
        <PlaceholderButton
          label="Generate Compliance PDF"
          variant="button-primary"
          message="Frontend placeholder: PDF generator endpoint is not connected in this hackathon prototype."
        />
        <PlaceholderButton
          label="Download Report JSON"
          variant="button-ghost"
          message="Frontend placeholder: structured report export will be wired in backend phase."
        />
      </section>

      <section className="offline-note" style={{ marginTop: '1rem' }}>
        {transparencyNote}
      </section>
    </main>
  );
}

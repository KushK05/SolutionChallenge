import DistributionChart from '../components/DistributionChart';
import PlaceholderButton from '../components/PlaceholderButton';
import {
  augmentedDistribution,
  originalDistribution,
  platformMetrics,
  transparencyNote,
} from '../data/mockData';

export default function AugmentationResultsPage() {
  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: '0 0 0.35rem' }}>Augmentation Results</h1>
        <p className="editorial-italic" style={{ margin: 0 }}>
          Balanced augmentation from pre-trained synthetic library targeting underrepresented cohorts.
        </p>
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Before Augmentation</div>
          <h3 style={{ marginTop: '0.45rem' }}>Bias Score: {platformMetrics.biasScoreBefore}</h3>
          <p style={{ color: 'var(--text-soft)' }}>
            Original distribution is concentrated in Monk 1-4, with minimal deep-skin representation.
          </p>
          <div className="badge badge-terracotta">Underrepresented: Monk 7-10</div>
        </article>

        <article className="card">
          <div className="label-caps">After Augmentation</div>
          <h3 style={{ marginTop: '0.45rem' }}>
            Bias Score: {platformMetrics.biasScoreAfter} ({platformMetrics.syntheticImagesAdded} synthetic added)
          </h3>
          <p style={{ color: 'var(--text-soft)' }}>
            Synthetic assets increase cohort coverage and reduce disparity in darker Monk buckets.
          </p>
          <div className="badge badge-success">Improved Fairness</div>
        </article>
      </section>

      <section className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Distribution Comparison</h3>
        <DistributionChart original={originalDistribution} augmented={augmentedDistribution} />
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Before</div>
          <div className="skin-swatch" style={{ marginTop: '0.8rem', background: 'linear-gradient(140deg, #f3d8bd, #d8aa7a)' }} />
          <p style={{ color: 'var(--text-soft)' }}>
            Baseline slices show dominant representation in lighter cohorts and sparse examples in Monk 9-10.
          </p>
        </article>
        <article className="card">
          <div className="label-caps">After</div>
          <div className="skin-swatch" style={{ marginTop: '0.8rem', background: 'linear-gradient(140deg, #b77a52, #3d241b)' }} />
          <p style={{ color: 'var(--text-soft)' }}>
            Augmented slices include high-variance synthetic samples tuned for clinical fairness evaluation.
          </p>
        </article>
      </section>

      <section style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
        <PlaceholderButton
          label="Download Augmented Dataset"
          variant="button-primary"
          message="Frontend placeholder: this will download original + synthetic zipped package."
        />
        <PlaceholderButton
          label="Export Augmentation Metadata"
          variant="button-ghost"
          message="Frontend placeholder: metadata export API not connected."
        />
      </section>

      <section className="offline-note" style={{ marginTop: '1rem' }}>
        {transparencyNote}
      </section>
    </main>
  );
}

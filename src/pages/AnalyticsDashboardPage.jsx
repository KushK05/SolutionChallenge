import { useMemo, useState } from 'react';
import DistributionChart from '../components/DistributionChart';
import FilterControls from '../components/FilterControls';
import DatasetTable from '../components/DatasetTable';
import PlaceholderButton from '../components/PlaceholderButton';
import {
  augmentedDistribution,
  datasetRecords,
  originalDistribution,
  platformMetrics,
  transparencyNote,
} from '../data/mockData';
import { filterDataset } from '../utils/filters';

const initialFilters = {
  monkBucket: 'All',
  itaRange: 'all',
  source: 'All',
  status: 'All',
  query: '',
};

export default function AnalyticsDashboardPage() {
  const [filters, setFilters] = useState(initialFilters);

  const filteredRecords = useMemo(() => filterDataset(datasetRecords, filters), [filters]);

  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: '0 0 0.35rem' }}>Analytics Dashboard</h1>
        <p className="editorial-italic" style={{ margin: 0 }}>
          Before/after fairness analytics with cohort-level filtering.
        </p>
      </section>

      <section className="grid-3" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Total Images Uploaded</div>
          <div className="stat">{platformMetrics.totalImagesUploaded}</div>
        </article>
        <article className="card">
          <div className="label-caps">Bias Score Before</div>
          <div className="stat" style={{ color: 'var(--terracotta)' }}>{platformMetrics.biasScoreBefore}</div>
        </article>
        <article className="card">
          <div className="label-caps">Bias Score After</div>
          <div className="stat" style={{ color: 'var(--success)' }}>{platformMetrics.biasScoreAfter}</div>
        </article>
      </section>

      <section className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ marginTop: 0 }}>Monk Distribution Shift</h3>
        <DistributionChart original={originalDistribution} augmented={augmentedDistribution} />
      </section>

      <FilterControls filters={filters} setFilters={setFilters} />

      <section style={{ marginTop: '1rem', marginBottom: '0.8rem', display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <div className="label-caps">Filtered Records</div>
          <h3 style={{ margin: '0.25rem 0 0' }}>{filteredRecords.length} rows</h3>
        </div>

        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
          <button className="button-ghost" onClick={() => setFilters(initialFilters)}>
            Reset Filters
          </button>
          <PlaceholderButton
            label="Export Filtered CSV"
            variant="button-primary"
            message="Frontend placeholder: filtered CSV export will be connected to reporting service later."
          />
        </div>
      </section>

      <DatasetTable rows={filteredRecords} />

      <section style={{ marginTop: '1rem' }} className="offline-note">
        {transparencyNote}
      </section>
    </main>
  );
}

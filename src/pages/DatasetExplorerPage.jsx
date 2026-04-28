import { useMemo, useState } from 'react';
import FilterControls from '../components/FilterControls';
import { datasetRecords, monkPalette, transparencyNote } from '../data/mockData';
import { filterDataset } from '../utils/filters';
import PlaceholderButton from '../components/PlaceholderButton';

const initialFilters = {
  monkBucket: 'All',
  itaRange: 'all',
  source: 'All',
  status: 'All',
  query: '',
};

export default function DatasetExplorerPage() {
  const [filters, setFilters] = useState(initialFilters);
  const records = useMemo(() => filterDataset(datasetRecords, filters), [filters]);

  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: '0 0 0.35rem' }}>Dataset Explorer</h1>
        <p className="editorial-italic" style={{ margin: 0 }}>
          Inspect source composition across Monk buckets, ITA bands, and synthetic coverage.
        </p>
      </section>

      <FilterControls filters={filters} setFilters={setFilters} />

      <section style={{ marginTop: '1rem', marginBottom: '0.8rem', display: 'flex', justifyContent: 'space-between', gap: '0.9rem', flexWrap: 'wrap' }}>
        <span className="badge badge-amber">{records.length} assets shown</span>
        <PlaceholderButton
          label="Download Data Package"
          variant="button-dark"
          message="Frontend placeholder: packaged image download will be provided by backend archive endpoint."
        />
      </section>

      <section className="image-grid">
        {records.map((record) => (
          <article className="image-tile" key={record.id}>
            <div className="skin-swatch" style={{ background: `linear-gradient(145deg, ${monkPalette[record.monkBucket]}, #fef9f2)` }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
              <strong>{record.id}</strong>
              <span className={`badge ${record.source === 'Synthetic' ? 'badge-terracotta' : 'badge-amber'}`}>{record.source}</span>
            </div>
            <div style={{ marginTop: '0.4rem', fontSize: '0.92rem', color: 'var(--text-soft)' }}>
              <div>{record.filename}</div>
              <div>{record.monkBucket} · ITA {record.ita.toFixed(1)}°</div>
              <div>{record.diagnosis}</div>
            </div>
          </article>
        ))}
      </section>

      <section className="offline-note" style={{ marginTop: '1rem' }}>
        {transparencyNote}
      </section>
    </main>
  );
}

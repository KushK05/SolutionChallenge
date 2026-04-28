import { itaRanges, monkOptions, sourceOptions, statusOptions } from '../data/mockData';

export default function FilterControls({ filters, setFilters }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="card">
      <div className="label-caps" style={{ marginBottom: '0.8rem' }}>
        Analytics Filters
      </div>

      <div className="filter-row">
        <div>
          <label className="label-caps">Monk Bucket</label>
          <select className="select" value={filters.monkBucket} onChange={(e) => update('monkBucket', e.target.value)}>
            {monkOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-caps">ITA Range</label>
          <select className="select" value={filters.itaRange} onChange={(e) => update('itaRange', e.target.value)}>
            {itaRanges.map((range) => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-caps">Source</label>
          <select className="select" value={filters.source} onChange={(e) => update('source', e.target.value)}>
            {sourceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-caps">Status</label>
          <select className="select" value={filters.status} onChange={(e) => update('status', e.target.value)}>
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-caps">Filename Search</label>
          <input
            className="input"
            placeholder="search by filename"
            value={filters.query}
            onChange={(e) => update('query', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

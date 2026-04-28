import { monkPalette } from '../data/mockData';

function statusBadgeClass(status) {
  if (status === 'Balanced') return 'badge badge-success';
  return 'badge badge-terracotta';
}

export default function DatasetTable({ rows }) {
  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Filename</th>
            <th>Monk Bucket</th>
            <th>ITA</th>
            <th>Source</th>
            <th>Status</th>
            <th>Diagnosis</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((record) => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.filename}</td>
              <td>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      background: monkPalette[record.monkBucket],
                      border: '1px solid #ffffff8a',
                    }}
                  />
                  {record.monkBucket}
                </span>
              </td>
              <td>{record.ita.toFixed(1)}°</td>
              <td>{record.source}</td>
              <td>
                <span className={statusBadgeClass(record.status)}>{record.status}</span>
              </td>
              <td>{record.diagnosis}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

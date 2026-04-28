import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { monkPalette } from '../data/mockData';

const barColors = [
  monkPalette['Monk 1-2'],
  monkPalette['Monk 3-4'],
  monkPalette['Monk 5-6'],
  monkPalette['Monk 7-8'],
  monkPalette['Monk 9-10'],
];

const CustomLegend = ({ payload }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
    {payload.map((entry) => (
      <span key={entry.value} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
        <span style={{ width: 11, height: 11, borderRadius: 999, background: entry.color, border: '1px solid #ffffff80' }} />
        {entry.value}
      </span>
    ))}
  </div>
);

export default function DistributionChart({ original, augmented, height = 320 }) {
  const merged = original.map((item) => {
    const after = augmented.find((entry) => entry.bucket === item.bucket);
    return {
      bucket: item.bucket,
      before: item.percent,
      after: after?.percent ?? item.percent,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={merged} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#efe3d4" />
        <XAxis dataKey="bucket" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(v) => `${v}%`} />
        <Tooltip formatter={(value) => `${value}%`} />
        <Legend content={<CustomLegend />} />

        <Bar dataKey="before" name="Original" radius={[6, 6, 0, 0]}>
          {merged.map((entry, index) => (
            <Cell key={`before-${entry.bucket}`} fill={barColors[index]} />
          ))}
        </Bar>
        <Bar dataKey="after" name="After Augmentation" radius={[6, 6, 0, 0]}>
          {merged.map((entry, index) => (
            <Cell key={`after-${entry.bucket}`} fill={barColors[index]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

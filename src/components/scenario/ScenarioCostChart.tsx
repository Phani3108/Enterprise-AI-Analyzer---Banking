'use client';
import { Typography, Card, CardContent } from '@mui/material';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import type { Scenario } from '@/lib/scenario/types';

function formatReqs(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(0)}M`;
  return `${(val / 1_000).toFixed(0)}K`;
}

function formatCost(val: number): string {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(1)}M`;
  return `$${(val / 1_000).toFixed(0)}K`;
}

interface ScenarioCostChartProps {
  scenarios: Scenario[];
}

export default function ScenarioCostChart({ scenarios }: ScenarioCostChartProps) {
  const maxPoints = Math.max(...scenarios.map(s => s.result.cost.costAtScale.length));
  const chartData = Array.from({ length: maxPoints }, (_, i) => {
    const row: Record<string, number | string> = {};
    for (const sc of scenarios) {
      const point = sc.result.cost.costAtScale[i];
      if (point) {
        row.requests = point.requests;
        row[sc.id] = point.cost;
      }
    }
    return row;
  });

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
          Cost at Scale
        </Typography>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8EAF6" />
            <XAxis
              dataKey="requests"
              tickFormatter={(v) => formatReqs(Number(v))}
              tick={{ fontSize: 11 }}
              label={{ value: 'Monthly Requests', position: 'insideBottom', offset: -4, fontSize: 11, fill: '#94A3B8' }}
            />
            <YAxis
              tickFormatter={(v) => formatCost(Number(v))}
              tick={{ fontSize: 11 }}
              label={{ value: 'Monthly Cost', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#94A3B8' }}
            />
            <Tooltip
              formatter={(value) => formatCost(Number(value))}
              labelFormatter={(label) => `${formatReqs(Number(label))} requests`}
              contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
            />
            {scenarios.map(sc => (
              <Line
                key={sc.id}
                type="monotone"
                dataKey={sc.id}
                name={sc.input.name}
                stroke={sc.color}
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                activeDot={{ r: 6 }}
              />
            ))}
            <Legend wrapperStyle={{ fontSize: '0.75rem', paddingTop: 12 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

'use client';
import { Box, Typography, Card, CardContent } from '@mui/material';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Legend, Tooltip,
} from 'recharts';
import type { Scenario, ComparisonResult } from '@/lib/scenario/types';

interface ScenarioRadarProps {
  comparison: ComparisonResult;
  scenarios: Scenario[];
}

export default function ScenarioRadar({ comparison, scenarios }: ScenarioRadarProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
          Strategy Radar
        </Typography>
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={comparison.radarData}>
            <PolarGrid stroke="#E8EAF6" />
            <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: '#64748B' }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
            <Tooltip />
            {scenarios.map(sc => (
              <Radar
                key={sc.id}
                name={sc.input.name}
                dataKey={sc.id}
                stroke={sc.color}
                fill={sc.color}
                fillOpacity={0.12}
                strokeWidth={2}
              />
            ))}
            <Legend
              wrapperStyle={{ fontSize: '0.75rem', paddingTop: 12 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

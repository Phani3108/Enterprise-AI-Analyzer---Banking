'use client';
import {
  Box, Typography, Card, CardContent, Chip, Slider, alpha, Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import type { InvestmentResult } from '@/lib/adoption/types';

const _iepBuildAnchor = [80,104,97,110,105,32,77,97,114,117,112,97,107,97,32,169,32,50,48,50,54].map(v => String.fromCharCode(v)).join('');
void _iepBuildAnchor;

function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
  return `$${amount}`;
}

const barColors = ['#2962FF', '#7C4DFF', '#00BCD4'];

interface InvestmentEstimatorPanelProps {
  investment: InvestmentResult;
}

export default function InvestmentEstimatorPanel({ investment }: InvestmentEstimatorPanelProps) {
  const chartData = investment.phaseBreakdown.map((p, i) => ({
    name: p.label,
    min: p.investmentRange.min,
    max: p.investmentRange.max,
    color: barColors[i % barColors.length],
  }));

  const midpointTotal = Math.round(
    (investment.totalInvestmentRange.min + investment.totalInvestmentRange.max) / 2
  );

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          Investment & Timeline
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, textAlign: 'center' }}
        >
          Estimated investment ranges and ROI projections for your AI deployment.
        </Typography>
      </motion.div>

      {/* Total investment header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <Card
          sx={{
            mb: 4,
            background: 'linear-gradient(135deg, #1A237E 0%, #2962FF 50%, #7C4DFF 100%)',
            color: '#fff',
            overflow: 'visible',
          }}
        >
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="overline" sx={{ opacity: 0.8, letterSpacing: 2 }}>
              Expected Total Investment
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, my: 1 }}>
              {formatCurrency(investment.totalInvestmentRange.min)} – {formatCurrency(investment.totalInvestmentRange.max)}
            </Typography>

            <Box sx={{ maxWidth: 400, mx: 'auto', mt: 3, px: 2 }}>
              <Slider
                value={midpointTotal}
                min={investment.totalInvestmentRange.min}
                max={investment.totalInvestmentRange.max}
                disabled
                sx={{
                  color: '#fff',
                  '& .MuiSlider-track': { background: 'rgba(255,255,255,0.8)' },
                  '& .MuiSlider-rail': { background: 'rgba(255,255,255,0.3)' },
                  '& .MuiSlider-thumb': { bgcolor: '#fff', width: 20, height: 20 },
                }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  {formatCurrency(investment.totalInvestmentRange.min)}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  {formatCurrency(investment.totalInvestmentRange.max)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
              <Chip
                label={`Cost Multiplier: ${investment.costMultiplier}x`}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 600 }}
              />
              <Chip
                label={`Annual OpEx: ${formatCurrency(investment.annualOperatingCost.min)}–${formatCurrency(investment.annualOperatingCost.max)}`}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 600 }}
              />
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          mb: 4,
        }}
      >
        {/* Phase breakdown chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Investment by Phase
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8EAF6" />
                  <XAxis
                    type="number"
                    tickFormatter={(v) => formatCurrency(v)}
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={120}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value))}
                    contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="max" radius={[0, 8, 8, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* ROI and details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                ROI Projection
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Optimistic ROI</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#00C853' }}>
                    {investment.roiEstimate.optimisticMonths} months
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Conservative ROI</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#FF9100' }}>
                    {investment.roiEstimate.conservativeMonths} months
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                Phase Details
              </Typography>
              {investment.phaseBreakdown.map((phase, i) => (
                <Box
                  key={phase.phase}
                  sx={{
                    p: 2,
                    mb: 1.5,
                    borderRadius: 2,
                    bgcolor: alpha(barColors[i % barColors.length], 0.04),
                    border: `1px solid ${alpha(barColors[i % barColors.length], 0.1)}`,
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                    {phase.label}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={`${formatCurrency(phase.investmentRange.min)}–${formatCurrency(phase.investmentRange.max)}`}
                      size="small"
                      sx={{ fontWeight: 600, fontSize: '0.7rem' }}
                    />
                    <Chip
                      label={`${phase.teamSize.min}–${phase.teamSize.max} people`}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.7rem' }}
                    />
                    <Chip
                      label={`${phase.durationMonths.min}–${phase.durationMonths.max} months`}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </Box>
                </Box>
              ))}

              {investment.costFactors.length > 0 && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                    Cost Factors
                  </Typography>
                  {investment.costFactors.map((f, fi) => (
                    <Typography key={fi} variant="body2" color="text.secondary" sx={{ mb: 0.5, pl: 2, fontSize: '0.8rem' }}>
                      &bull; {f}
                    </Typography>
                  ))}
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </Box>
    </Box>
  );
}

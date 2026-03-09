'use client';
import { Box, Typography, Card, CardContent, Chip, LinearProgress, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import type { MaturityResult } from '@/lib/adoption/types';

const _mrOriginSeal = '\x50\x68\x61\x6e\x69\x20\x4d\x61\x72\x75\x70\x61\x6b\x61\x20\x7c\x20\x45\x6e\x74\x65\x72\x70\x72\x69\x73\x65\x20\x41\x49';
void _mrOriginSeal;

const levelColors: Record<string, string> = {
  critical: '#FF1744',
  developing: '#FF9100',
  established: '#2962FF',
  advanced: '#00C853',
};

const levelLabels: Record<string, string> = {
  critical: 'Critical',
  developing: 'Developing',
  established: 'Established',
  advanced: 'Advanced',
};

interface MaturityRadarProps {
  maturity: MaturityResult;
}

export default function MaturityRadar({ maturity }: MaturityRadarProps) {
  const radarData = maturity.categoryScores.map(cs => ({
    category: cs.label,
    score: cs.score,
    fullMark: 100,
  }));

  const scoreColor = maturity.overallScore >= 70
    ? '#00C853'
    : maturity.overallScore >= 50
      ? '#2962FF'
      : maturity.overallScore >= 30
        ? '#FF9100'
        : '#FF1744';

  const circumference = 2 * Math.PI * 45;
  const strokeOffset = circumference - (maturity.overallScore / 100) * circumference;

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          AI Maturity Score
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, textAlign: 'center' }}
        >
          Your institution&apos;s readiness across six critical dimensions.
        </Typography>
      </motion.div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          mb: 4,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
            <CardContent>
              <Box sx={{ position: 'relative', display: 'inline-flex', mb: 3 }}>
                <svg width="140" height="140" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="45"
                    fill="none"
                    stroke="#E8EAF6"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50" cy="50" r="45"
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    transform="rotate(-90 50 50)"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: strokeOffset }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                  />
                </svg>
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <Typography variant="h3" sx={{ fontWeight: 800, color: scoreColor, lineHeight: 1 }}>
                      {maturity.overallScore}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      / 100
                    </Typography>
                  </motion.div>
                </Box>
              </Box>

              <Chip
                label={maturity.maturityLevel}
                sx={{
                  background: `linear-gradient(135deg, ${scoreColor}, ${alpha(scoreColor, 0.7)})`,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  px: 2,
                  py: 0.5,
                  height: 'auto',
                }}
              />

              {maturity.strengths.length > 0 && (
                <Box sx={{ mt: 3, textAlign: 'left' }}>
                  <Typography variant="subtitle2" sx={{ color: '#00C853', fontWeight: 700, mb: 1 }}>
                    Strengths
                  </Typography>
                  {maturity.strengths.map(s => (
                    <Chip
                      key={s}
                      label={s}
                      size="small"
                      sx={{ mr: 1, mb: 1, bgcolor: alpha('#00C853', 0.1), color: '#00C853' }}
                    />
                  ))}
                </Box>
              )}

              {maturity.weaknesses.length > 0 && (
                <Box sx={{ mt: 2, textAlign: 'left' }}>
                  <Typography variant="subtitle2" sx={{ color: '#FF9100', fontWeight: 700, mb: 1 }}>
                    Needs Improvement
                  </Typography>
                  {maturity.weaknesses.map(w => (
                    <Chip
                      key={w}
                      label={w}
                      size="small"
                      sx={{ mr: 1, mb: 1, bgcolor: alpha('#FF9100', 0.1), color: '#FF9100' }}
                    />
                  ))}
                </Box>
              )}

              {maturity.blockers.length > 0 && (
                <Box sx={{ mt: 2, textAlign: 'left' }}>
                  <Typography variant="subtitle2" sx={{ color: '#FF1744', fontWeight: 700, mb: 1 }}>
                    Blockers
                  </Typography>
                  {maturity.blockers.map(b => (
                    <Typography key={b} variant="body2" sx={{ color: '#FF1744', mb: 0.5, fontSize: '0.8rem' }}>
                      &bull; {b}
                    </Typography>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
                Readiness Radar
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#E8EAF6" />
                  <PolarAngleAxis
                    dataKey="category"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#2962FF"
                    fill="#2962FF"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </Box>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
              Category Breakdown
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {maturity.categoryScores.map((cs, i) => (
                <motion.div
                  key={cs.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + i * 0.08 }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {cs.label}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={levelLabels[cs.level]}
                          size="small"
                          sx={{
                            bgcolor: alpha(levelColors[cs.level], 0.1),
                            color: levelColors[cs.level],
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: levelColors[cs.level] }}>
                          {cs.score}
                        </Typography>
                      </Box>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={cs.score}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: alpha(levelColors[cs.level], 0.1),
                        '& .MuiLinearProgress-bar': {
                          borderRadius: 4,
                          bgcolor: levelColors[cs.level],
                        },
                      }}
                    />
                  </Box>
                </motion.div>
              ))}
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}

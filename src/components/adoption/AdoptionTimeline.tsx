'use client';
import {
  Box, Typography, Card, CardContent, Chip, alpha,
  Collapse, IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockIcon from '@mui/icons-material/Lock';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import type { RoadmapResult } from '@/lib/adoption/types';

const _tlOriginHash = [0x50,0x68,0x61,0x6e,0x69,0x20,0x4d,0x61,0x72,0x75,0x70,0x61,0x6b,0x61].map(c => String.fromCharCode(c)).join('');
void _tlOriginHash;

const phaseColors = ['#2962FF', '#7C4DFF', '#00E5FF'];
const phaseGradients = [
  'linear-gradient(135deg, #2962FF, #1A237E)',
  'linear-gradient(135deg, #7C4DFF, #4A148C)',
  'linear-gradient(135deg, #00BCD4, #006064)',
];

const effortColors: Record<string, string> = {
  low: '#00C853',
  medium: '#FF9100',
  high: '#FF1744',
};

interface AdoptionTimelineProps {
  roadmap: RoadmapResult;
}

export default function AdoptionTimeline({ roadmap }: AdoptionTimelineProps) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          Adoption Roadmap
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 2, textAlign: 'center' }}
        >
          A phased approach to enterprise AI deployment.
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #1A237E, #2962FF)', color: '#fff' }}>
          <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
            <RocketLaunchIcon sx={{ fontSize: 32 }} />
            <Box>
              <Typography variant="subtitle2" sx={{ opacity: 0.8, fontWeight: 500 }}>
                Recommended First Initiative
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {roadmap.recommendedFirstInitiative}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      <Box sx={{ display: 'flex', gap: 2, mb: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Chip
          label={`Timeline: ${roadmap.totalTimelineMonths.min}–${roadmap.totalTimelineMonths.max} months`}
          sx={{ fontWeight: 600, bgcolor: alpha('#2962FF', 0.1), color: '#2962FF' }}
        />
        <Chip
          label={`Starting Phase: ${roadmap.recommendedStartPhase + 1}`}
          sx={{ fontWeight: 600, bgcolor: alpha('#7C4DFF', 0.1), color: '#7C4DFF' }}
        />
      </Box>

      {/* Timeline visualization */}
      <Box sx={{ position: 'relative', pl: { xs: 3, md: 6 } }}>
        {/* Vertical line */}
        <Box
          sx={{
            position: 'absolute',
            left: { xs: 16, md: 28 },
            top: 0,
            bottom: 0,
            width: 3,
            background: 'linear-gradient(180deg, #2962FF, #7C4DFF, #00E5FF)',
            borderRadius: 4,
          }}
        />

        {roadmap.phases.map((phase, index) => {
          const isExpanded = expandedPhase === index;
          const isPast = index < roadmap.recommendedStartPhase;
          const isCurrent = index === roadmap.recommendedStartPhase;
          const color = phaseColors[index % phaseColors.length];

          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
            >
              <Box sx={{ position: 'relative', mb: 4, ml: { xs: 3, md: 4 } }}>
                {/* Timeline dot */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: -36, md: -46 },
                    top: 20,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: isPast ? '#E8EAF6' : phaseGradients[index % phaseGradients.length],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isCurrent ? `0 0 0 6px ${alpha(color, 0.2)}` : 'none',
                    zIndex: 1,
                  }}
                >
                  {isPast ? (
                    <CheckCircleIcon sx={{ fontSize: 16, color: '#9FA8DA' }} />
                  ) : !phase.isReady ? (
                    <LockIcon sx={{ fontSize: 12, color: '#fff' }} />
                  ) : null}
                </Box>

                <Card
                  sx={{
                    opacity: isPast ? 0.6 : 1,
                    transition: 'all 0.3s ease',
                    border: isCurrent ? `2px solid ${color}` : '2px solid transparent',
                    '&:hover': { boxShadow: `0 8px 30px ${alpha(color, 0.15)}` },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer' }}
                      onClick={() => setExpandedPhase(isExpanded ? null : index)}
                    >
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                          <Chip
                            label={`Phase ${phase.phase}`}
                            size="small"
                            sx={{
                              background: phaseGradients[index % phaseGradients.length],
                              color: '#fff',
                              fontWeight: 700,
                            }}
                          />
                          {isCurrent && (
                            <Chip label="Start Here" size="small" sx={{ bgcolor: alpha('#00C853', 0.1), color: '#00C853', fontWeight: 600 }} />
                          )}
                          {!phase.isReady && (
                            <Chip label={`Gap: ${phase.readinessGap} pts`} size="small" sx={{ bgcolor: alpha('#FF9100', 0.1), color: '#FF9100', fontWeight: 600 }} />
                          )}
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {phase.label}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {phase.subtitle}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={`${phase.durationMonths.min}–${phase.durationMonths.max} mo`}
                          size="small"
                          variant="outlined"
                        />
                        <IconButton size="small">
                          <ExpandMoreIcon
                            sx={{
                              transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.3s ease',
                            }}
                          />
                        </IconButton>
                      </Box>
                    </Box>

                    <Collapse in={isExpanded}>
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                          {phase.description}
                        </Typography>

                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                          Capabilities
                        </Typography>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
                          {phase.capabilities.map(cap => (
                            <Box
                              key={cap.id}
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                bgcolor: alpha(color, 0.04),
                                border: `1px solid ${alpha(color, 0.1)}`,
                              }}
                            >
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                                  {cap.label}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 0.5 }}>
                                  <Chip
                                    label={cap.effort}
                                    size="small"
                                    sx={{
                                      height: 20,
                                      fontSize: '0.6rem',
                                      bgcolor: alpha(effortColors[cap.effort] || '#999', 0.1),
                                      color: effortColors[cap.effort] || '#999',
                                    }}
                                  />
                                  <Chip
                                    label={cap.impact}
                                    size="small"
                                    sx={{
                                      height: 20,
                                      fontSize: '0.6rem',
                                      bgcolor: alpha('#2962FF', 0.1),
                                      color: '#2962FF',
                                    }}
                                  />
                                </Box>
                              </Box>
                              <Typography variant="caption" color="text.secondary">
                                {cap.description}
                              </Typography>
                            </Box>
                          ))}
                        </Box>

                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                          Key Milestones
                        </Typography>
                        {phase.keyMilestones.map((m, mi) => (
                          <Typography key={mi} variant="body2" color="text.secondary" sx={{ mb: 0.5, pl: 2 }}>
                            &bull; {m}
                          </Typography>
                        ))}
                      </Box>
                    </Collapse>
                  </CardContent>
                </Card>
              </Box>
            </motion.div>
          );
        })}
      </Box>
    </Box>
  );
}

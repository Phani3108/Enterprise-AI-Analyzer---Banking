'use client';
import {
  Box, Typography, Card, CardContent, Chip, Accordion, AccordionSummary,
  AccordionDetails, alpha, Tooltip as MuiTooltip,
} from '@mui/material';
import { motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShieldIcon from '@mui/icons-material/Shield';
import type { RiskResult } from '@/lib/adoption/types';

const _rlProvenanceGuard = Object.freeze({
  _sig: typeof atob !== 'undefined' ? atob('Q29weXJpZ2h0IDIwMjYgUGhhbmkgTWFydXBha2EuIEFsbCByaWdodHMgcmVzZXJ2ZWQu') : '',
  _ver: '1.0.0',
});
void _rlProvenanceGuard;

const categoryColors: Record<string, string> = {
  governance: '#7C4DFF',
  security: '#FF1744',
  infrastructure: '#FF9100',
  model_ops: '#2962FF',
  engineering: '#00C853',
};

const categoryLabels: Record<string, string> = {
  governance: 'Governance',
  security: 'Security',
  infrastructure: 'Infrastructure',
  model_ops: 'Model Ops',
  engineering: 'Engineering',
};

const riskLevelColors: Record<string, string> = {
  low: '#00C853',
  medium: '#FF9100',
  high: '#FF5722',
  critical: '#FF1744',
};

interface RiskLandscapeProps {
  risks: RiskResult;
}

export default function RiskLandscape({ risks }: RiskLandscapeProps) {
  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          Risk Landscape
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, textAlign: 'center' }}
        >
          Key risks to assess and mitigate before deploying enterprise AI.
        </Typography>
      </motion.div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
          gap: 3,
          mb: 4,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <Card sx={{ textAlign: 'center', p: 3 }}>
            <CardContent>
              <Typography variant="h3" sx={{ fontWeight: 800, color: riskLevelColors[risks.riskLevel] }}>
                {risks.aggregateRiskScore.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Aggregate Risk Score
              </Typography>
              <Chip
                label={risks.riskLevel.toUpperCase()}
                sx={{
                  bgcolor: alpha(riskLevelColors[risks.riskLevel], 0.1),
                  color: riskLevelColors[risks.riskLevel],
                  fontWeight: 700,
                }}
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <Card sx={{ textAlign: 'center', p: 3 }}>
            <CardContent>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#2962FF' }}>
                {risks.risks.length}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Risk Factors Identified
              </Typography>
              <Chip
                label={`${risks.topRisks.length} Critical`}
                sx={{ bgcolor: alpha('#FF1744', 0.1), color: '#FF1744', fontWeight: 700 }}
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <Card sx={{ textAlign: 'center', p: 3 }}>
            <CardContent>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#7C4DFF' }}>
                {Object.keys(risks.riskByCategory).length}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Risk Categories
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center', flexWrap: 'wrap' }}>
                {Object.entries(risks.riskByCategory).map(([cat, data]) => (
                  <Chip
                    key={cat}
                    label={`${categoryLabels[cat] || cat}: ${data.count}`}
                    size="small"
                    sx={{
                      bgcolor: alpha(categoryColors[cat] || '#999', 0.1),
                      color: categoryColors[cat] || '#999',
                      fontSize: '0.65rem',
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Box>

      {/* Risk bubble visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card sx={{ mb: 4, p: 3 }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
              Risk Severity Map
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                justifyContent: 'center',
                py: 3,
              }}
            >
              {risks.risks.map((risk, i) => {
                const size = 50 + risk.severity * 80;
                const color = categoryColors[risk.category] || '#999';
                return (
                  <MuiTooltip
                    key={risk.id}
                    title={
                      <Box>
                        <Typography variant="subtitle2">{risk.label}</Typography>
                        <Typography variant="caption">
                          Severity: {(risk.severity * 100).toFixed(0)}% | Probability: {(risk.adjustedProbability * 100).toFixed(0)}%
                        </Typography>
                      </Box>
                    }
                  >
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 200,
                        damping: 15,
                        delay: 0.5 + i * 0.08,
                      }}
                    >
                      <Box
                        sx={{
                          width: size,
                          height: size,
                          borderRadius: '50%',
                          background: `radial-gradient(circle at 30% 30%, ${alpha(color, 0.3)}, ${alpha(color, 0.15)})`,
                          border: `2px solid ${alpha(color, 0.4)}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.1)',
                            boxShadow: `0 0 20px ${alpha(color, 0.3)}`,
                          },
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: color,
                            fontWeight: 700,
                            fontSize: size > 80 ? '0.65rem' : '0.55rem',
                            textAlign: 'center',
                            px: 0.5,
                            lineHeight: 1.2,
                          }}
                        >
                          {risk.label.split(' ').slice(0, 2).join(' ')}
                        </Typography>
                      </Box>
                    </motion.div>
                  </MuiTooltip>
                );
              })}
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Detailed risk list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Detailed Risk Analysis
        </Typography>
        {risks.risks.map((risk, i) => (
          <motion.div
            key={risk.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
          >
            <Accordion
              sx={{
                mb: 1.5,
                borderRadius: '12px !important',
                '&::before': { display: 'none' },
                border: `1px solid ${alpha(categoryColors[risk.category] || '#999', 0.2)}`,
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                  <ShieldIcon sx={{ color: categoryColors[risk.category] || '#999' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {risk.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {risk.description.slice(0, 100)}...
                    </Typography>
                  </Box>
                  <Chip
                    label={`${(risk.riskScore * 100).toFixed(0)}%`}
                    size="small"
                    sx={{
                      bgcolor: alpha(categoryColors[risk.category] || '#999', 0.1),
                      color: categoryColors[risk.category] || '#999',
                      fontWeight: 700,
                    }}
                  />
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {risk.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Chip
                    label={`Severity: ${(risk.severity * 100).toFixed(0)}%`}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={`Probability: ${(risk.adjustedProbability * 100).toFixed(0)}%`}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={categoryLabels[risk.category] || risk.category}
                    size="small"
                    sx={{
                      bgcolor: alpha(categoryColors[risk.category] || '#999', 0.1),
                      color: categoryColors[risk.category] || '#999',
                    }}
                  />
                </Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Mitigation Strategies
                </Typography>
                {risk.mitigations.map((m, mi) => (
                  <Typography key={mi} variant="body2" color="text.secondary" sx={{ mb: 0.5, pl: 2 }}>
                    &bull; {m}
                  </Typography>
                ))}
              </AccordionDetails>
            </Accordion>
          </motion.div>
        ))}
      </motion.div>
    </Box>
  );
}

'use client';
import { Box, Typography, Card, CardContent, Chip, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import type { Scenario } from '@/lib/scenario/types';

const categoryLabels: Record<string, string> = {
  gateway: 'API Gateway',
  compute: 'Compute',
  ai: 'AI Platform',
  search: 'Search',
  data: 'Data Store',
  monitoring: 'Monitoring',
};

const categoryOrder = ['gateway', 'compute', 'ai', 'search', 'data', 'monitoring'];

interface ScenarioArchitectureDiffProps {
  scenarios: Scenario[];
}

export default function ScenarioArchitectureDiff({ scenarios }: ScenarioArchitectureDiffProps) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
          Architecture Comparison
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `120px ${scenarios.map(() => '1fr').join(' ')}`,
            gap: 0,
          }}
        >
          {/* Header row */}
          <Box sx={{ p: 1 }} />
          {scenarios.map(sc => (
            <Box key={sc.id} sx={{ p: 1.5, textAlign: 'center' }}>
              <Chip
                label={sc.input.name}
                size="small"
                sx={{
                  bgcolor: alpha(sc.color, 0.1),
                  color: sc.color,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  maxWidth: '100%',
                }}
              />
            </Box>
          ))}

          {/* Service rows */}
          {categoryOrder.map((cat, ri) => (
            <Box key={cat} sx={{ display: 'contents' }}>
              <Box
                sx={{
                  p: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  borderTop: ri > 0 ? '1px solid' : 'none',
                  borderColor: 'divider',
                }}
              >
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748B', fontSize: '0.7rem' }}>
                  {categoryLabels[cat]}
                </Typography>
              </Box>

              {scenarios.map((sc, ci) => {
                const service = sc.result.architecture.services.find(s => s.category === cat);
                const isDifferent = scenarios.some(other =>
                  other.id !== sc.id &&
                  other.result.architecture.services.find(s => s.category === cat)?.name !== service?.name
                );

                return (
                  <motion.div
                    key={`${sc.id}-${cat}`}
                    initial={{ opacity: 0, x: ci * 5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: ri * 0.06 + ci * 0.03 }}
                    style={{ display: 'flex' }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        flex: 1,
                        textAlign: 'center',
                        borderTop: ri > 0 ? '1px solid' : 'none',
                        borderLeft: ci > 0 ? '1px solid' : 'none',
                        borderColor: 'divider',
                        bgcolor: isDifferent ? alpha(sc.color, 0.03) : 'transparent',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.5,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: isDifferent ? 700 : 500,
                          fontSize: '0.78rem',
                          color: isDifferent ? sc.color : '#1A1A2E',
                        }}
                      >
                        {service?.name ?? '—'}
                      </Typography>
                      {isDifferent && (
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: sc.color,
                          }}
                        />
                      )}
                    </Box>
                  </motion.div>
                );
              })}
            </Box>
          ))}
        </Box>

        {/* Architecture flow */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, textAlign: 'center', color: '#64748B' }}>
            Service Flow
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: scenarios.map(() => '1fr').join(' '),
              gap: 3,
            }}
          >
            {scenarios.map(sc => (
              <Box key={sc.id}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, color: sc.color, display: 'block', textAlign: 'center', mb: 1 }}
                >
                  {sc.input.name}
                </Typography>
                {sc.result.architecture.services.map((svc, si) => (
                  <Box key={svc.category} sx={{ textAlign: 'center' }}>
                    <Box
                      sx={{
                        py: 1,
                        px: 1.5,
                        borderRadius: 2,
                        border: `1px solid ${alpha(sc.color, 0.2)}`,
                        bgcolor: alpha(sc.color, 0.03),
                        mb: 0.5,
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
                        {svc.name}
                      </Typography>
                    </Box>
                    {si < sc.result.architecture.services.length - 1 && (
                      <ArrowDownwardIcon sx={{ fontSize: 14, color: alpha(sc.color, 0.3), my: -0.3 }} />
                    )}
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

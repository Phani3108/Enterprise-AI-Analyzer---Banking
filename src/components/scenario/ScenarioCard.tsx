'use client';
import {
  Box, Typography, Card, CardContent, Chip, IconButton, alpha, Checkbox,
  Tooltip,
} from '@mui/material';
import { motion } from 'framer-motion';
import EditIcon from '@mui/icons-material/Edit';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Scenario } from '@/lib/scenario/types';
import platformData from '@/data/scenario_platforms.json';

const riskColors: Record<string, string> = {
  low: '#00C853',
  medium: '#FF9100',
  high: '#FF1744',
};

interface ScenarioCardProps {
  scenario: Scenario;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  index: number;
}

export default function ScenarioCard({
  scenario, isSelected, onToggleSelect, onEdit, onDuplicate, onDelete, index,
}: ScenarioCardProps) {
  const { input, result, color } = scenario;
  const useCaseLabel = platformData.useCaseLabels[input.useCase as keyof typeof platformData.useCaseLabels] ?? input.useCase;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      layout
    >
      <Card
        sx={{
          position: 'relative',
          overflow: 'visible',
          border: isSelected ? `2px solid ${color}` : '2px solid transparent',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: `0 12px 32px ${alpha(color, 0.2)}`,
          },
        }}
        onClick={() => onToggleSelect(scenario.id)}
      >
        {/* Color accent bar */}
        <Box
          sx={{
            height: 4,
            background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.5)})`,
            borderRadius: '16px 16px 0 0',
          }}
        />

        <CardContent sx={{ p: 2.5, pt: 2 }}>
          {/* Header row */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Checkbox
                checked={isSelected}
                onChange={() => onToggleSelect(scenario.id)}
                onClick={e => e.stopPropagation()}
                size="small"
                sx={{
                  p: 0,
                  color: alpha(color, 0.4),
                  '&.Mui-checked': { color },
                }}
              />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {input.name}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.25 }}>
              <Tooltip title="Edit">
                <IconButton size="small" onClick={e => { e.stopPropagation(); onEdit(scenario.id); }}>
                  <EditIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Duplicate">
                <IconButton size="small" onClick={e => { e.stopPropagation(); onDuplicate(scenario.id); }}>
                  <ContentCopyIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" onClick={e => { e.stopPropagation(); onDelete(scenario.id); }}>
                  <DeleteOutlineIcon sx={{ fontSize: 16, color: '#FF1744' }} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Use case + platform */}
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontSize: '0.8rem' }}>
            {useCaseLabel}
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.8, flexWrap: 'wrap', mb: 2 }}>
            <Chip
              label={result.platform.platformName}
              size="small"
              sx={{
                bgcolor: alpha(color, 0.08),
                color,
                fontWeight: 700,
                fontSize: '0.7rem',
              }}
            />
            <Chip
              label={input.securityLevel}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.65rem', textTransform: 'capitalize' }}
            />
            <Chip
              label={input.deploymentModel.replace(/_/g, ' ')}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.65rem', textTransform: 'capitalize' }}
            />
          </Box>

          {/* Score + metrics */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              bgcolor: alpha(color, 0.03),
              border: `1px solid ${alpha(color, 0.08)}`,
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color, lineHeight: 1 }}>
                {result.compositeScore}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
                Score
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#1A237E', lineHeight: 1 }}>
                ${(result.cost.monthlyCost / 1000).toFixed(1)}K
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
                /month
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1A237E' }}>
                {result.architecture.estimatedLatency}ms
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
                Latency
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Chip
                label={result.readiness.deploymentRisk}
                size="small"
                sx={{
                  bgcolor: alpha(riskColors[result.readiness.deploymentRisk], 0.1),
                  color: riskColors[result.readiness.deploymentRisk],
                  fontWeight: 700,
                  fontSize: '0.65rem',
                  textTransform: 'capitalize',
                  height: 22,
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem', display: 'block', mt: 0.3 }}>
                Risk
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}

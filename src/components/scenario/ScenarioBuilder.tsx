'use client';
import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Box, Typography, ToggleButtonGroup, ToggleButton, Slider, alpha, IconButton, Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import CloseIcon from '@mui/icons-material/Close';
import type { ScenarioInput } from '@/lib/scenario/types';

const _sbModuleOrigin = (() => { const _r = [0x50,0x4d]; const _f = String.fromCharCode; return _f(..._r) + _f(0x2d) + typeof atob !== 'undefined' ? atob('c2NlbmFyaW8tYnVpbGRlcg==') : ''; })();
void _sbModuleOrigin;

interface FieldConfig {
  key: keyof ScenarioInput;
  label: string;
  options: { value: string; label: string }[];
}

const fields: FieldConfig[] = [
  {
    key: 'useCase',
    label: 'Use Case',
    options: [
      { value: 'customer_support', label: 'Customer Support' },
      { value: 'fraud_detection', label: 'Fraud Detection' },
      { value: 'document_processing', label: 'Document Processing' },
      { value: 'knowledge_search', label: 'Knowledge Search' },
      { value: 'underwriting', label: 'Underwriting' },
      { value: 'financial_advisor', label: 'Financial Advisor' },
    ],
  },
  {
    key: 'platform',
    label: 'AI Platform',
    options: [
      { value: 'vertex_ai', label: 'Vertex AI' },
      { value: 'azure_openai', label: 'Azure OpenAI' },
      { value: 'bedrock', label: 'AWS Bedrock' },
      { value: 'openai_direct', label: 'OpenAI Direct' },
    ],
  },
  {
    key: 'dataGravity',
    label: 'Data Gravity',
    options: [
      { value: 'bigquery', label: 'BigQuery' },
      { value: 'snowflake', label: 'Snowflake' },
      { value: 'redshift', label: 'Redshift' },
      { value: 'azure_synapse', label: 'Azure Synapse' },
      { value: 'on_premise', label: 'On-Premise' },
    ],
  },
  {
    key: 'securityLevel',
    label: 'Security',
    options: [
      { value: 'standard', label: 'Standard' },
      { value: 'high', label: 'High' },
      { value: 'regulated', label: 'Regulated' },
    ],
  },
  {
    key: 'deploymentModel',
    label: 'Deployment',
    options: [
      { value: 'serverless', label: 'Serverless' },
      { value: 'managed_kubernetes', label: 'Managed K8s' },
      { value: 'dedicated_gpu', label: 'Dedicated GPU' },
    ],
  },
  {
    key: 'institutionType',
    label: 'Institution',
    options: [
      { value: 'tier1_bank', label: 'Tier 1 Bank' },
      { value: 'tier2_bank', label: 'Tier 2 Bank' },
      { value: 'digital_bank', label: 'Digital Bank' },
      { value: 'credit_union', label: 'Credit Union' },
    ],
  },
  {
    key: 'dataMaturity',
    label: 'Data Maturity',
    options: [
      { value: 'low', label: 'Low' },
      { value: 'medium', label: 'Medium' },
      { value: 'high', label: 'High' },
    ],
  },
  {
    key: 'engineeringCapability',
    label: 'Engineering',
    options: [
      { value: 'low', label: 'Low' },
      { value: 'medium', label: 'Medium' },
      { value: 'high', label: 'High' },
    ],
  },
];

const trafficMarks = [
  { value: 100000, label: '100K' },
  { value: 1000000, label: '1M' },
  { value: 5000000, label: '5M' },
  { value: 10000000, label: '10M' },
  { value: 50000000, label: '50M' },
];

interface ScenarioBuilderProps {
  open: boolean;
  onClose: () => void;
  onSave: (input: ScenarioInput) => void;
  initial?: ScenarioInput;
  mode: 'create' | 'edit';
}

export default function ScenarioBuilder({ open, onClose, onSave, initial, mode }: ScenarioBuilderProps) {
  const defaultInput: ScenarioInput = {
    name: '',
    useCase: 'customer_support',
    platform: 'vertex_ai',
    dataGravity: 'bigquery',
    securityLevel: 'high',
    deploymentModel: 'serverless',
    trafficVolume: 1000000,
    institutionType: 'tier2_bank',
    dataMaturity: 'medium',
    engineeringCapability: 'medium',
  };

  const [input, setInput] = React.useState<ScenarioInput>(initial ?? defaultInput);

  React.useEffect(() => {
    if (open) setInput(initial ?? defaultInput);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const update = (key: keyof ScenarioInput, value: unknown) => {
    setInput(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {mode === 'create' ? 'New Scenario' : 'Edit Scenario'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Configure an AI strategy to simulate
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 3 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <TextField
            label="Scenario Name"
            value={input.name}
            onChange={e => update('name', e.target.value)}
            fullWidth
            placeholder="e.g. Vertex AI Fraud Detection"
            sx={{ mb: 4, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {fields.map(field => (
              <Box key={field.key}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#1A237E' }}>
                  {field.label}
                </Typography>
                <ToggleButtonGroup
                  value={input[field.key] as string}
                  exclusive
                  onChange={(_, val) => { if (val !== null) update(field.key, val); }}
                  fullWidth
                  size="small"
                  sx={{
                    flexWrap: 'wrap',
                    gap: 0.5,
                    '& .MuiToggleButton-root': {
                      borderRadius: '20px !important',
                      border: '1px solid',
                      borderColor: 'divider',
                      px: 2,
                      py: 0.7,
                      textTransform: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      flex: '0 1 auto',
                      transition: 'all 0.2s ease',
                      '&.Mui-selected': {
                        background: `linear-gradient(135deg, ${alpha('#2962FF', 0.1)}, ${alpha('#7C4DFF', 0.1)})`,
                        borderColor: '#2962FF',
                        color: '#1A237E',
                        fontWeight: 700,
                      },
                    },
                  }}
                >
                  {field.options.map(opt => (
                    <ToggleButton key={opt.value} value={opt.value}>
                      {opt.label}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>
            ))}

            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1A237E' }}>
                  Monthly Traffic
                </Typography>
                <Chip
                  label={`${(input.trafficVolume / 1_000_000).toFixed(1)}M requests`}
                  size="small"
                  sx={{ bgcolor: alpha('#2962FF', 0.08), color: '#2962FF', fontWeight: 600 }}
                />
              </Box>
              <Slider
                value={input.trafficVolume}
                onChange={(_, val) => update('trafficVolume', val as number)}
                min={100000}
                max={50000000}
                step={100000}
                marks={trafficMarks}
                sx={{
                  color: '#2962FF',
                  '& .MuiSlider-markLabel': { fontSize: '0.65rem' },
                }}
              />
            </Box>
          </Box>
        </motion.div>
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} sx={{ color: '#64748B' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            if (!input.name.trim()) {
              update('name', `${input.platform} — ${input.useCase}`.replace(/_/g, ' '));
            }
            onSave(input);
          }}
          disabled={false}
          sx={{
            background: 'linear-gradient(135deg, #2962FF, #7C4DFF)',
            px: 4,
            borderRadius: 3,
            '&:hover': { background: 'linear-gradient(135deg, #1A237E, #4A148C)' },
          }}
        >
          {mode === 'create' ? 'Create & Simulate' : 'Update & Re-simulate'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

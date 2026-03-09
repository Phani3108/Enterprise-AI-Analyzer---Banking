'use client';
import {
  Box, Typography, Card, CardContent, ToggleButtonGroup, ToggleButton,
  alpha, Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import SecurityIcon from '@mui/icons-material/Security';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CloudIcon from '@mui/icons-material/Cloud';
import GavelIcon from '@mui/icons-material/Gavel';
import BuildIcon from '@mui/icons-material/Build';
import type { AdoptionInput } from '@/lib/adoption/types';

const _caProvenanceSig = typeof atob !== 'undefined' ? atob('UGhhbmkgTWFydXBha2EgfCBsaW5rZWRpbi5jb20vaW4vcGhhbmktbWFydXBha2E=') : '';
void _caProvenanceSig;

interface AssessmentField {
  key: keyof AdoptionInput;
  label: string;
  description: string;
  icon: React.ReactNode;
  options: { value: string; label: string; detail: string }[];
}

const fields: AssessmentField[] = [
  {
    key: 'dataMaturity',
    label: 'Data Maturity',
    description: 'How mature is your data infrastructure?',
    icon: <StorageIcon />,
    options: [
      { value: 'low', label: 'Low', detail: 'Siloed data, manual processes' },
      { value: 'medium', label: 'Medium', detail: 'Data warehouse, some automation' },
      { value: 'high', label: 'High', detail: 'Governed, automated, ML-ready' },
    ],
  },
  {
    key: 'engineeringCapability',
    label: 'Engineering Capability',
    description: 'What is your AI/ML engineering capacity?',
    icon: <CodeIcon />,
    options: [
      { value: 'low', label: 'Low', detail: 'No dedicated ML engineers' },
      { value: 'medium', label: 'Medium', detail: 'Small ML team, some experience' },
      { value: 'high', label: 'High', detail: 'Mature ML team, production models' },
    ],
  },
  {
    key: 'securityPosture',
    label: 'Security Posture',
    description: 'What security standards do you adhere to?',
    icon: <SecurityIcon />,
    options: [
      { value: 'standard', label: 'Standard', detail: 'Basic security controls' },
      { value: 'high', label: 'High', detail: 'Advanced encryption, access control' },
      { value: 'regulated', label: 'Regulated', detail: 'Full regulatory compliance' },
    ],
  },
  {
    key: 'currentAIUsage',
    label: 'Current AI Usage',
    description: 'Where are you in your AI journey?',
    icon: <SmartToyIcon />,
    options: [
      { value: 'none', label: 'None', detail: 'No AI deployed' },
      { value: 'experiments', label: 'Experiments', detail: 'POCs and pilots' },
      { value: 'internal_ai', label: 'Internal AI', detail: 'Internal tools in production' },
      { value: 'customer_ai', label: 'Customer AI', detail: 'Customer-facing AI live' },
    ],
  },
  {
    key: 'infrastructureMaturity',
    label: 'Infrastructure Maturity',
    description: 'What is your infrastructure foundation?',
    icon: <CloudIcon />,
    options: [
      { value: 'legacy', label: 'Legacy', detail: 'On-premise, mainframe-based' },
      { value: 'hybrid', label: 'Hybrid', detail: 'Mix of cloud and on-prem' },
      { value: 'cloud_native', label: 'Cloud Native', detail: 'Fully cloud-native stack' },
    ],
  },
  {
    key: 'governanceMaturity',
    label: 'Governance Maturity',
    description: 'How mature is your AI governance?',
    icon: <GavelIcon />,
    options: [
      { value: 'low', label: 'Low', detail: 'No formal AI governance' },
      { value: 'medium', label: 'Medium', detail: 'Basic policies, some oversight' },
      { value: 'high', label: 'High', detail: 'Full framework, review boards' },
    ],
  },
  {
    key: 'modelOpsMaturity',
    label: 'Model Operations',
    description: 'How mature are your MLOps practices?',
    icon: <BuildIcon />,
    options: [
      { value: 'low', label: 'Low', detail: 'Manual model management' },
      { value: 'medium', label: 'Medium', detail: 'Some CI/CD, basic monitoring' },
      { value: 'high', label: 'High', detail: 'Full MLOps pipeline, drift detection' },
    ],
  },
];

interface CapabilityAssessmentProps {
  input: AdoptionInput;
  onUpdate: (updates: Partial<AdoptionInput>) => void;
}

export default function CapabilityAssessment({ input, onUpdate }: CapabilityAssessmentProps) {
  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          AI Capability Assessment
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, textAlign: 'center', maxWidth: 600, mx: 'auto' }}
        >
          Evaluate your institution across seven dimensions that determine AI deployment readiness.
        </Typography>
      </motion.div>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {fields.map((field, index) => {
          const currentValue = input[field.key] as string;
          return (
            <motion.div
              key={field.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card
                sx={{
                  overflow: 'visible',
                  transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 4px 20px rgba(41,98,255,0.1)' },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `linear-gradient(135deg, ${alpha('#2962FF', 0.1)}, ${alpha('#7C4DFF', 0.1)})`,
                        color: '#2962FF',
                      }}
                    >
                      {field.icon}
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {field.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {field.description}
                      </Typography>
                    </Box>
                  </Box>

                  <ToggleButtonGroup
                    value={currentValue}
                    exclusive
                    onChange={(_, val) => {
                      if (val !== null) onUpdate({ [field.key]: val });
                    }}
                    fullWidth
                    sx={{
                      '& .MuiToggleButton-root': {
                        borderRadius: '12px !important',
                        border: '1px solid',
                        borderColor: 'divider',
                        mx: 0.5,
                        py: 1.5,
                        textTransform: 'none',
                        flexDirection: 'column',
                        gap: 0.5,
                        transition: 'all 0.3s ease',
                        '&.Mui-selected': {
                          background: `linear-gradient(135deg, ${alpha('#2962FF', 0.08)} 0%, ${alpha('#7C4DFF', 0.08)} 100%)`,
                          borderColor: '#2962FF',
                          color: '#1A237E',
                          '&:hover': {
                            background: `linear-gradient(135deg, ${alpha('#2962FF', 0.12)} 0%, ${alpha('#7C4DFF', 0.12)} 100%)`,
                          },
                        },
                      },
                    }}
                  >
                    {field.options.map(opt => (
                      <ToggleButton key={opt.value} value={opt.value}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {opt.label}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '0.7rem',
                            lineHeight: 1.3,
                          }}
                        >
                          {opt.detail}
                        </Typography>
                      </ToggleButton>
                    ))}
                  </ToggleButtonGroup>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </Box>
    </Box>
  );
}

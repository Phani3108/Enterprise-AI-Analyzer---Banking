'use client';
import { useState, useCallback, useMemo } from 'react';
import { Box, Button, Typography, alpha, AppBar, Toolbar, IconButton } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HomeIcon from '@mui/icons-material/Home';
import { useRouter } from 'next/navigation';

import AdoptionStepper from '@/components/adoption/AdoptionStepper';
import InstitutionProfile from '@/components/adoption/InstitutionProfile';
import CapabilityAssessment from '@/components/adoption/CapabilityAssessment';
import MaturityRadar from '@/components/adoption/MaturityRadar';
import RiskLandscape from '@/components/adoption/RiskLandscape';
import AdoptionTimeline from '@/components/adoption/AdoptionTimeline';
import InvestmentEstimatorPanel from '@/components/adoption/InvestmentEstimatorPanel';
import ExecutiveSummary from '@/components/adoption/ExecutiveSummary';

import { analyzeAdoption } from '@/lib/adoption/readinessBreakdown';
import type { AdoptionInput, AdoptionResult } from '@/lib/adoption/types';

const TOTAL_STEPS = 6;

const defaultInput: AdoptionInput = {
  institutionType: 'tier2_bank',
  institutionName: '',
  dataMaturity: 'medium',
  engineeringCapability: 'medium',
  securityPosture: 'high',
  currentAIUsage: 'experiments',
  infrastructureMaturity: 'hybrid',
  governanceMaturity: 'medium',
  modelOpsMaturity: 'low',
};

export default function EnterpriseAIReadinessPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [input, setInput] = useState<AdoptionInput>(defaultInput);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleUpdate = useCallback((updates: Partial<AdoptionInput>) => {
    setInput(prev => ({ ...prev, ...updates }));
    setHasAnalyzed(false);
  }, []);

  const result: AdoptionResult | null = useMemo(() => {
    if (activeStep >= 2) {
      setHasAnalyzed(true);
      return analyzeAdoption(input);
    }
    return null;
  }, [input, activeStep]);

  const handleNext = () => {
    if (activeStep < TOTAL_STEPS - 1) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(prev => prev - 1);
    }
  };

  const handleStepClick = (step: number) => {
    if (step <= 1 || hasAnalyzed || result) {
      setActiveStep(step);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return <InstitutionProfile input={input} onUpdate={handleUpdate} />;
      case 1:
        return <CapabilityAssessment input={input} onUpdate={handleUpdate} />;
      case 2:
        return result ? <RiskLandscape risks={result.risks} /> : null;
      case 3:
        return result ? <MaturityRadar maturity={result.maturity} /> : null;
      case 4:
        return result ? <AdoptionTimeline roadmap={result.roadmap} /> : null;
      case 5:
        return result ? (
          <Box>
            <InvestmentEstimatorPanel investment={result.investment} />
            <Box sx={{ mt: 6 }}>
              <ExecutiveSummary result={result} />
            </Box>
          </Box>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
      className="mesh-gradient"
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #1A237E 0%, #2962FF 100%)',
        }}
      >
        <Toolbar>
          <IconButton color="inherit" onClick={() => router.push('/')} sx={{ mr: 1 }}>
            <HomeIcon />
          </IconButton>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.2 }}>
              Enterprise AI Adoption Analyzer
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.85 }}>
              {input.institutionName
                ? `Assessment for ${input.institutionName}`
                : 'Strategic AI readiness assessment'}
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <AdoptionStepper activeStep={activeStep} onStepClick={handleStepClick} />

      <Box
        sx={{
          flexGrow: 1,
          py: { xs: 4, md: 6 },
          overflow: 'auto',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </Box>

      {/* Navigation bar */}
      <Box
        sx={{
          py: 2,
          px: 4,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(41,98,255,0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
        }}
      >
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{
            borderColor: alpha('#2962FF', 0.3),
            color: '#2962FF',
            '&:hover': { borderColor: '#2962FF', bgcolor: alpha('#2962FF', 0.04) },
          }}
        >
          Back
        </Button>

        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          Step {activeStep + 1} of {TOTAL_STEPS}
        </Typography>

        {activeStep < TOTAL_STEPS - 1 ? (
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={handleNext}
            sx={{
              background: 'linear-gradient(135deg, #2962FF, #7C4DFF)',
              px: 4,
              '&:hover': {
                background: 'linear-gradient(135deg, #1A237E, #4A148C)',
              },
            }}
          >
            {activeStep === 1 ? 'Analyze' : 'Next'}
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={() => setActiveStep(0)}
            sx={{
              background: 'linear-gradient(135deg, #00C853, #009624)',
              px: 4,
              '&:hover': {
                background: 'linear-gradient(135deg, #009624, #006B1B)',
              },
            }}
          >
            New Assessment
          </Button>
        )}
      </Box>
    </Box>
  );
}

'use client';
import { Box, Typography, useTheme, useMediaQuery, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PsychologyIcon from '@mui/icons-material/Psychology';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import SpeedIcon from '@mui/icons-material/Speed';
import TimelineIcon from '@mui/icons-material/Timeline';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

const steps = [
  { label: 'Profile', icon: AccountBalanceIcon },
  { label: 'Assessment', icon: PsychologyIcon },
  { label: 'Risks', icon: WarningAmberIcon },
  { label: 'Score', icon: SpeedIcon },
  { label: 'Roadmap', icon: TimelineIcon },
  { label: 'Investment', icon: AccountBalanceWalletIcon },
];

interface AdoptionStepperProps {
  activeStep: number;
  onStepClick: (step: number) => void;
}

export default function AdoptionStepper({ activeStep, onStepClick }: AdoptionStepperProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        py: isMobile ? 1.5 : 2.5,
        px: { xs: 1.5, md: 4 },
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(41,98,255,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isMobile ? 0 : 0.5,
          maxWidth: 800,
          mx: 'auto',
        }}
      >
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;
          const isHighlighted = isActive || isCompleted;
          const IconComp = step.icon;

          return (
            <Box key={step.label} sx={{ display: 'flex', alignItems: 'center' }}>
              {/* Step item */}
              <Box
                onClick={() => onStepClick(index)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  px: isMobile ? 0.8 : 2,
                  transition: 'all 0.3s ease',
                  '&:hover .step-icon': {
                    transform: 'scale(1.12)',
                    boxShadow: `0 4px 16px ${alpha('#2962FF', 0.25)}`,
                  },
                }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.15 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Box
                    className="step-icon"
                    sx={{
                      width: isMobile ? 36 : 44,
                      height: isMobile ? 36 : 44,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isHighlighted
                        ? 'linear-gradient(135deg, #2962FF 0%, #7C4DFF 100%)'
                        : '#F0F0FF',
                      color: isHighlighted ? '#fff' : '#B0B8D9',
                      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: isActive
                        ? '0 4px 20px rgba(41,98,255,0.4)'
                        : 'none',
                      position: 'relative',
                    }}
                  >
                    <IconComp sx={{ fontSize: isMobile ? 18 : 22 }} />
                    {isCompleted && !isActive && (
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: -2,
                          right: -2,
                          width: 14,
                          height: 14,
                          borderRadius: '50%',
                          bgcolor: '#00C853',
                          border: '2px solid #fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.5rem',
                          color: '#fff',
                          fontWeight: 800,
                        }}
                      >
                        &#10003;
                      </Box>
                    )}
                  </Box>
                </motion.div>
                {!isMobile && (
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 0.8,
                      fontSize: '0.7rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isHighlighted ? '#1A237E' : '#B0B8D9',
                      transition: 'all 0.3s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {step.label}
                  </Typography>
                )}
              </Box>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <Box
                  sx={{
                    width: isMobile ? 16 : 40,
                    height: 3,
                    borderRadius: 4,
                    flexShrink: 0,
                    background: isCompleted
                      ? 'linear-gradient(90deg, #2962FF, #7C4DFF)'
                      : '#EDEDF5',
                    transition: 'background 0.4s ease',
                    mt: isMobile ? 0 : -2.2,
                  }}
                />
              )}
            </Box>
          );
        })}
      </Box>

      {/* Mobile: show current step label below */}
      {isMobile && (
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 1,
            fontWeight: 700,
            color: '#1A237E',
            fontSize: '0.75rem',
          }}
        >
          {steps[activeStep]?.label}
        </Typography>
      )}
    </Box>
  );
}

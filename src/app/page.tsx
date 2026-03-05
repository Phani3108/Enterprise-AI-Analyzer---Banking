'use client';
import { Box, Typography, Button, alpha, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const journeySteps = [
  { num: '01', label: 'Profile your institution', color: '#2962FF' },
  { num: '02', label: 'Assess AI capabilities', color: '#7C4DFF' },
  { num: '03', label: 'Map the risk landscape', color: '#FF1744' },
  { num: '04', label: 'Score AI maturity', color: '#00E5FF' },
  { num: '05', label: 'Generate adoption roadmap', color: '#FF9100' },
  { num: '06', label: 'Estimate investment & ROI', color: '#00C853' },
];

export default function Home() {
  const router = useRouter();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        px: 3,
      }}
    >
      {/* Ambient background */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          background: '#FAFAFE',
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          top: '-30%',
          right: '-15%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(41,98,255,0.06) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          bottom: '-20%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,77,255,0.05) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 720,
          width: '100%',
          textAlign: 'center',
        }}
      >
        {/* Subtle chip label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Chip
            label="Enterprise GenAI Strategy Console"
            size="small"
            sx={{
              mb: 4,
              bgcolor: alpha('#2962FF', 0.06),
              color: '#2962FF',
              fontWeight: 600,
              fontSize: '0.75rem',
              letterSpacing: '0.04em',
              border: `1px solid ${alpha('#2962FF', 0.12)}`,
            }}
          />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <Typography
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '3.8rem' },
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: '#0D0D2B',
              mb: 3,
            }}
          >
            Is your bank ready
            <br />
            <Box
              component="span"
              className="gradient-text"
            >
              for enterprise AI?
            </Box>
          </Typography>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.15rem' },
              color: '#64748B',
              maxWidth: 520,
              mx: 'auto',
              lineHeight: 1.7,
              mb: 5,
            }}
          >
            Evaluate AI maturity, model deployment risks, and generate a
            strategic adoption roadmap for financial institutions.
          </Typography>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              onClick={() => router.push('/enterprise-ai-readiness')}
              endIcon={<ArrowForwardIcon />}
              sx={{
                background: 'linear-gradient(135deg, #1A237E 0%, #2962FF 100%)',
                color: '#fff',
                px: 5,
                py: 1.6,
                fontSize: '1.05rem',
                fontWeight: 600,
                borderRadius: '60px',
                textTransform: 'none',
                boxShadow: '0 8px 30px rgba(41,98,255,0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 12px 40px rgba(41,98,255,0.45)',
                  transform: 'translateY(-2px)',
                  background: 'linear-gradient(135deg, #0D1552 0%, #1A237E 100%)',
                },
              }}
            >
              Start Assessment
            </Button>
            <Button
              onClick={() => router.push('/scenario-studio')}
              sx={{
                border: `1.5px solid ${alpha('#7C4DFF', 0.3)}`,
                color: '#7C4DFF',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '60px',
                textTransform: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#7C4DFF',
                  bgcolor: alpha('#7C4DFF', 0.04),
                  transform: 'translateY(-2px)',
                  boxShadow: `0 8px 24px ${alpha('#7C4DFF', 0.2)}`,
                },
              }}
            >
              Scenario Studio
            </Button>
          </Box>
        </motion.div>

        {/* Journey steps — the differentiator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Box
            sx={{
              mt: 8,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: { xs: 0.8, md: 1.2 },
            }}
          >
            {journeySteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.08 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: { xs: 1.5, md: 2 },
                    py: { xs: 0.8, md: 1 },
                    borderRadius: '40px',
                    bgcolor: alpha(step.color, 0.05),
                    border: `1px solid ${alpha(step.color, 0.12)}`,
                    transition: 'all 0.25s ease',
                    cursor: 'default',
                    '&:hover': {
                      bgcolor: alpha(step.color, 0.1),
                      transform: 'translateY(-2px)',
                      boxShadow: `0 4px 16px ${alpha(step.color, 0.15)}`,
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      color: step.color,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {step.num}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.72rem', md: '0.78rem' },
                      fontWeight: 500,
                      color: '#3C3C5A',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {step.label}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Subtle footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <Typography
            sx={{
              mt: 8,
              fontSize: '0.72rem',
              color: '#B0B8D9',
              letterSpacing: '0.06em',
            }}
          >
            TOOL 4 OF 8 &middot; ENTERPRISE GENAI STRATEGY CONSOLE
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
}

'use client';
import {
  Box, Typography, Card, CardContent, CardActionArea,
  TextField, Chip, alpha,
} from '@mui/material';
import { motion } from 'framer-motion';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import BusinessIcon from '@mui/icons-material/Business';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import GroupsIcon from '@mui/icons-material/Groups';
import type { InstitutionType, AdoptionInput } from '@/lib/adoption/types';

const institutionOptions: { value: InstitutionType; label: string; description: string; icon: React.ReactNode }[] = [
  {
    value: 'tier1_bank',
    label: 'Tier 1 Bank',
    description: 'Global systemically important bank with $250B+ assets',
    icon: <AccountBalanceIcon sx={{ fontSize: 40 }} />,
  },
  {
    value: 'tier2_bank',
    label: 'Tier 2 Bank',
    description: 'Regional or national bank with $10B–$250B assets',
    icon: <BusinessIcon sx={{ fontSize: 40 }} />,
  },
  {
    value: 'digital_bank',
    label: 'Digital Bank',
    description: 'Cloud-native neobank or fintech with banking charter',
    icon: <PhoneIphoneIcon sx={{ fontSize: 40 }} />,
  },
  {
    value: 'credit_union',
    label: 'Credit Union',
    description: 'Member-owned cooperative financial institution',
    icon: <GroupsIcon sx={{ fontSize: 40 }} />,
  },
];

interface InstitutionProfileProps {
  input: AdoptionInput;
  onUpdate: (updates: Partial<AdoptionInput>) => void;
}

export default function InstitutionProfile({ input, onUpdate }: InstitutionProfileProps) {
  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: { xs: 2, md: 4 } }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography
          variant="h4"
          className="gradient-text"
          sx={{ mb: 1, fontWeight: 700, textAlign: 'center' }}
        >
          Institution Profile
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, textAlign: 'center', maxWidth: 600, mx: 'auto' }}
        >
          Select your institution type and provide context so we can calibrate the AI readiness assessment.
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <TextField
          label="Institution Name"
          value={input.institutionName}
          onChange={(e) => onUpdate({ institutionName: e.target.value })}
          fullWidth
          variant="outlined"
          placeholder="e.g. Meridian National Bank"
          sx={{
            mb: 5,
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              fontSize: '1.1rem',
            },
          }}
        />
      </motion.div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 3,
        }}
      >
        {institutionOptions.map((option, i) => {
          const isSelected = input.institutionType === option.value;
          return (
            <motion.div
              key={option.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            >
              <Card
                sx={{
                  border: isSelected ? '2px solid #2962FF' : '2px solid transparent',
                  background: isSelected
                    ? `linear-gradient(135deg, ${alpha('#2962FF', 0.04)} 0%, ${alpha('#7C4DFF', 0.04)} 100%)`
                    : '#fff',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    boxShadow: '0 8px 30px rgba(41,98,255,0.15)',
                  },
                }}
              >
                <CardActionArea onClick={() => onUpdate({ institutionType: option.value })}>
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        color: isSelected ? '#2962FF' : '#9FA8DA',
                        mb: 2,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {option.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {option.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {option.description}
                    </Typography>
                    {isSelected && (
                      <Chip
                        label="Selected"
                        size="small"
                        sx={{
                          mt: 2,
                          background: 'linear-gradient(135deg, #2962FF, #7C4DFF)',
                          color: '#fff',
                          fontWeight: 600,
                        }}
                      />
                    )}
                  </CardContent>
                </CardActionArea>
              </Card>
            </motion.div>
          );
        })}
      </Box>
    </Box>
  );
}

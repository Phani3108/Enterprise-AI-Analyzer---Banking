'use client';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Button, IconButton, alpha, Chip, Snackbar, Alert,
  AppBar, Toolbar, Tooltip,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import AddIcon from '@mui/icons-material/Add';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import HomeIcon from '@mui/icons-material/Home';
import ScienceIcon from '@mui/icons-material/Science';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

import ScenarioCard from '@/components/scenario/ScenarioCard';
import ScenarioBuilder from '@/components/scenario/ScenarioBuilder';
import ScenarioComparisonView from '@/components/scenario/ScenarioComparisonView';

import { runScenario } from '@/lib/scenario/scenarioEngine';
import { compareScenarios } from '@/lib/scenario/scenarioComparison';
import {
  loadScenarios, saveScenarios, deleteScenario, duplicateScenario,
  generateId, pickColor,
} from '@/lib/scenario/scenarioStorage';
import type { Scenario, ScenarioInput, ComparisonResult } from '@/lib/scenario/types';

export default function ScenarioStudioPage() {
  const router = useRouter();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [builderOpen, setBuilderOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [comparison, setComparison] = useState<ComparisonResult | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setScenarios(loadScenarios());
  }, []);

  const handleCreate = useCallback((input: ScenarioInput) => {
    const result = runScenario(input);
    const scenario: Scenario = {
      id: generateId(),
      input: {
        ...input,
        name: input.name || `${input.platform} — ${input.useCase}`.replace(/_/g, ' '),
      },
      result,
      color: pickColor(scenarios),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [...scenarios, scenario];
    saveScenarios(updated);
    setScenarios(updated);
    setBuilderOpen(false);
    setToast('Scenario created and simulated');
  }, [scenarios]);

  const handleEdit = useCallback((input: ScenarioInput) => {
    if (!editingId) return;
    const result = runScenario(input);
    const updated = scenarios.map(s =>
      s.id === editingId
        ? { ...s, input, result, updatedAt: Date.now() }
        : s
    );
    saveScenarios(updated);
    setScenarios(updated);
    setEditingId(null);
    setToast('Scenario updated and re-simulated');
  }, [editingId, scenarios]);

  const handleDuplicate = useCallback((id: string) => {
    const updated = duplicateScenario(id);
    setScenarios(updated);
    setToast('Scenario duplicated');
  }, []);

  const handleDelete = useCallback((id: string) => {
    const updated = deleteScenario(id);
    setScenarios(updated);
    setSelected(prev => { const next = new Set(prev); next.delete(id); return next; });
    setToast('Scenario deleted');
  }, []);

  const handleToggleSelect = useCallback((id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleCompare = useCallback(() => {
    const toCompare = scenarios.filter(s => selected.has(s.id));
    if (toCompare.length < 2) {
      setToast('Select at least 2 scenarios to compare');
      return;
    }
    const result = compareScenarios(toCompare);
    setComparison(result);
  }, [scenarios, selected]);

  const editingScenario = useMemo(
    () => scenarios.find(s => s.id === editingId),
    [scenarios, editingId]
  );

  const selectedScenarios = useMemo(
    () => scenarios.filter(s => selected.has(s.id)),
    [scenarios, selected]
  );

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-gradient">
      <AppBar
        position="static"
        elevation={0}
        sx={{ background: 'linear-gradient(135deg, #1A237E 0%, #2962FF 60%, #7C4DFF 100%)' }}
      >
        <Toolbar>
          <IconButton color="inherit" onClick={() => router.push('/')} sx={{ mr: 1 }}>
            <HomeIcon />
          </IconButton>
          <ScienceIcon sx={{ mr: 1.5, opacity: 0.9 }} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.2 }}>
              Scenario Studio
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Create, simulate, and compare AI deployment strategies
            </Typography>
          </Box>
          {scenarios.length > 0 && (
            <Chip
              label={`${scenarios.length} scenario${scenarios.length > 1 ? 's' : ''}`}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600, mr: 1 }}
            />
          )}
        </Toolbar>
      </AppBar>

      <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
        <AnimatePresence mode="wait">
          {comparison ? (
            <ScenarioComparisonView
              key="comparison"
              comparison={comparison}
              scenarios={selectedScenarios}
              onClose={() => setComparison(null)}
            />
          ) : (
            <motion.div
              key="canvas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Action bar */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 4,
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }} className="gradient-text">
                    Your Scenarios
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {scenarios.length === 0
                      ? 'Create your first AI strategy scenario'
                      : `${selected.size} selected for comparison`}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  {selected.size >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Button
                        variant="contained"
                        startIcon={<CompareArrowsIcon />}
                        onClick={handleCompare}
                        sx={{
                          background: 'linear-gradient(135deg, #7C4DFF, #2962FF)',
                          borderRadius: 3,
                          px: 3,
                          '&:hover': { background: 'linear-gradient(135deg, #4A148C, #1A237E)' },
                        }}
                      >
                        Compare ({selected.size})
                      </Button>
                    </motion.div>
                  )}
                  {selected.size > 0 && (
                    <Tooltip title="Clear selection">
                      <IconButton
                        onClick={() => setSelected(new Set())}
                        sx={{ color: '#64748B' }}
                      >
                        <DeleteSweepIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => { setEditingId(null); setBuilderOpen(true); }}
                    sx={{
                      background: 'linear-gradient(135deg, #2962FF, #1A237E)',
                      borderRadius: 3,
                      px: 3,
                      '&:hover': { background: 'linear-gradient(135deg, #1A237E, #0D1552)' },
                    }}
                  >
                    New Scenario
                  </Button>
                </Box>
              </Box>

              {/* Empty state */}
              {scenarios.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Box
                    sx={{
                      textAlign: 'center',
                      py: 12,
                      px: 4,
                      borderRadius: 4,
                      border: '2px dashed',
                      borderColor: alpha('#2962FF', 0.15),
                      bgcolor: alpha('#2962FF', 0.02),
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: alpha('#2962FF', 0.3),
                        bgcolor: alpha('#2962FF', 0.04),
                      },
                    }}
                    onClick={() => setBuilderOpen(true)}
                  >
                    <ScienceIcon sx={{ fontSize: 64, color: alpha('#2962FF', 0.2), mb: 2 }} />
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#1A237E', mb: 1 }}>
                      Create your first scenario
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', mb: 3 }}>
                      Configure an AI strategy — choose a use case, platform, infrastructure,
                      and security requirements. The system simulates all four engines and scores the outcome.
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<AddIcon />}
                      sx={{
                        borderColor: '#2962FF',
                        color: '#2962FF',
                        borderRadius: 3,
                        px: 4,
                      }}
                    >
                      New Scenario
                    </Button>
                  </Box>
                </motion.div>
              )}

              {/* Scenario grid */}
              {scenarios.length > 0 && (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: '1fr 1fr',
                      md: '1fr 1fr 1fr',
                      lg: '1fr 1fr 1fr 1fr',
                    },
                    gap: 3,
                  }}
                >
                  {scenarios.map((sc, i) => (
                    <ScenarioCard
                      key={sc.id}
                      scenario={sc}
                      isSelected={selected.has(sc.id)}
                      onToggleSelect={handleToggleSelect}
                      onEdit={(id) => { setEditingId(id); setBuilderOpen(true); }}
                      onDuplicate={handleDuplicate}
                      onDelete={handleDelete}
                      index={i}
                    />
                  ))}

                  {/* Add card */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: scenarios.length * 0.08 }}
                  >
                    <Box
                      onClick={() => { setEditingId(null); setBuilderOpen(true); }}
                      sx={{
                        border: '2px dashed',
                        borderColor: alpha('#2962FF', 0.15),
                        borderRadius: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        py: 6,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        minHeight: 200,
                        '&:hover': {
                          borderColor: '#2962FF',
                          bgcolor: alpha('#2962FF', 0.03),
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <AddIcon sx={{ fontSize: 36, color: alpha('#2962FF', 0.3), mb: 1 }} />
                      <Typography variant="body2" sx={{ color: alpha('#2962FF', 0.5), fontWeight: 600 }}>
                        Add Scenario
                      </Typography>
                    </Box>
                  </motion.div>
                </Box>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* Builder dialog */}
      <ScenarioBuilder
        open={builderOpen}
        onClose={() => { setBuilderOpen(false); setEditingId(null); }}
        onSave={editingId ? handleEdit : handleCreate}
        initial={editingScenario?.input}
        mode={editingId ? 'edit' : 'create'}
      />

      {/* Toast */}
      <Snackbar
        open={!!toast}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast(null)}
          severity="success"
          variant="filled"
          sx={{ borderRadius: 3 }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}

# Enterprise AI Adoption Analyzer

> **Is your bank ready for enterprise AI?**
> Evaluate AI maturity, model deployment risks, and generate a strategic adoption roadmap for financial institutions.

Part of the **Enterprise GenAI Strategy Console** — a suite of interconnected tools for banking and fintech CTOs evaluating enterprise AI deployment.



https://github.com/Phani3108/Enterprise-AI-Analyzer---Banking/raw/main/demo.mp4

---

## What This Does

This system evaluates whether a financial institution is ready to deploy production AI systems. It goes beyond simple assessments — it simulates multiple AI strategies and lets you compare outcomes side by side.

Two core tools:

### Tool 1 — Enterprise AI Adoption Analyzer

A 6-step guided assessment that generates:

- **AI Maturity Score** (0–100) across six dimensions
- **Risk Landscape** with severity modeling and mitigation strategies
- **Phased Adoption Roadmap** (Internal AI → Decision AI → Customer AI)
- **Investment Estimation** with cost multipliers and ROI projections
- **Executive Summary** with exportable brief

### Tool 2 — Scenario Studio

An interactive sandbox where users can:

- Create multiple AI deployment strategies
- Simulate platform fit, architecture, cost, and readiness for each
- Compare scenarios side-by-side with winner recommendation
- Visualize differences with radar charts, cost curves, and architecture diffs
- Export comparison briefs

---

## Screenshots

### Landing Page

Minimal, Google Labs-inspired design. No traditional dashboard chrome — just a focused question and clear entry points.

![Landing Page](screenshots/00_landing_page.png)

---

### Adoption Analyzer — Institution Profile

Select institution type (Tier 1 Bank, Digital Bank, Credit Union, etc.) to calibrate the assessment.

![Institution Profile](screenshots/10_step1_institution_profile.png)

---

### Adoption Analyzer — AI Capability Assessment

Evaluate your institution across 7 dimensions: data maturity, engineering capability, security posture, AI usage, infrastructure, governance, and model operations.

![Capability Assessment](screenshots/11_step2_capability_assessment.png)

---

### Adoption Analyzer — Risk Landscape

Bubble severity map showing 12 banking-specific AI deployment risks. Each risk has probability modeling adjusted to your institution profile, with actionable mitigation strategies.

![Risk Landscape](screenshots/12_step3_risk_landscape.png)

---

### Adoption Analyzer — AI Maturity Score

Animated circular score gauge with radar chart breakdown across all six assessment categories. Shows strengths, weaknesses, and blockers at a glance.

![Maturity Score](screenshots/13_step4_maturity_score.png)

---

### Adoption Analyzer — Adoption Roadmap

Three-phase timeline from Internal AI through Decision Intelligence to Customer-Facing AI. Each phase includes capabilities, milestones, effort/impact ratings, and prerequisites.

![Adoption Roadmap](screenshots/14_step5_adoption_roadmap.png)

---

### Adoption Analyzer — Investment & Timeline

Cost estimation with phase breakdown, bar chart visualization, ROI projection, and full executive summary with export.

![Investment Summary](screenshots/15_step6_investment_summary.png)

---

### Scenario Studio — Canvas

Create, duplicate, and manage multiple AI strategy scenarios. Each card shows composite score, monthly cost, latency, and deployment risk.

![Scenario Cards](screenshots/04_both_scenario_cards.png)

---

### Scenario Studio — Scenario Builder

Configure a scenario with 9 input dimensions: use case, platform, data gravity, security, deployment model, traffic volume, institution type, data maturity, and engineering capability.

![Scenario Builder](screenshots/02_vertex_ai_form_filled.png)

---

### Scenario Studio — Winner Recommendation

Select 2+ scenarios and compare. The system identifies a winner with confidence scoring and reasons.

![Winner Banner](screenshots/05_comparison_winner_banner.png)

---

### Scenario Studio — Strategy Radar

Multi-scenario radar chart comparing Platform Fit, Cost Efficiency, Risk Profile, Architecture simplicity, and Readiness.

![Strategy Radar](screenshots/07_radar_chart.png)

---

### Scenario Studio — Cost at Scale

Line chart showing how each scenario's cost scales across traffic volumes from 1M to 50M monthly requests.

![Cost Chart](screenshots/08_cost_chart.png)

---

### Scenario Studio — Architecture Comparison

Side-by-side service stack diff highlighting differences. Shows the full service flow for each scenario.

![Architecture Diff](screenshots/09_architecture_diff.png)

---

## Architecture

```
src/
├── app/
│   ├── page.tsx                           # Landing page
│   ├── enterprise-ai-readiness/page.tsx   # Adoption Analyzer (6-step stepper)
│   └── scenario-studio/page.tsx           # Scenario Studio (canvas + comparison)
├── components/
│   ├── adoption/                          # 8 adoption analyzer components
│   └── scenario/                          # 6 scenario studio components
├── data/
│   ├── banking_ai_maturity_framework.json # 6 categories, 24 criteria, weights
│   ├── banking_ai_risks.json             # 12 risks with severity & mitigations
│   ├── banking_ai_roadmaps.json          # 3 phases, 15 capabilities
│   └── scenario_platforms.json           # 4 platforms with full scoring data
└── lib/
    ├── adoption/                          # Maturity, risk, roadmap, investment engines
    └── scenario/                          # Scenario simulation, comparison, storage
```

All scoring logic is **deterministic and data-driven** — no hardcoded values. Weights, criteria, and baselines come from JSON data files.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| UI | Material UI 7 |
| Charts | Recharts |
| Animation | Framer Motion |
| Forms | react-hook-form + Zod |
| Storage | localStorage (Scenario Studio) |
| Build | Turbopack |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

### Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/enterprise-ai-readiness` | Adoption Analyzer (6-step assessment) |
| `/scenario-studio` | Scenario Studio (strategy sandbox) |

---

## Design Principles

- **Google Labs-inspired UX** — exploratory, visual, progressive disclosure
- **Different from traditional dashboards** — full-screen canvas, stepper workflow, minimal chrome
- **Deep fintech modeling** — SR 11-7 compliance, fair lending, PII protection, core banking integration
- **Enterprise maturity frameworks** — based on real AI adoption patterns in banking
- **Data-driven engines** — all calculations from configurable JSON, not hardcoded

---

## What This Demonstrates

| Capability | How |
|---|---|
| Product strategy | End-to-end AI adoption lifecycle |
| Enterprise architecture | Multi-cloud platform evaluation with real service stacks |
| Cloud ecosystem knowledge | Vertex AI, Azure OpenAI, Bedrock, OpenAI scoring and comparison |
| AI economics | Cost modeling with scale curves and ROI projection |
| UX thinking | Stepper workflow, interactive radar, animated score reveals |
| Decision frameworks | Scenario comparison with weighted multi-criteria scoring |

---

*Tool 4 of 8 in the Enterprise GenAI Strategy Console for Financial Institutions.*

---

## Author

**Created & developed by [Phani Marupaka](https://linkedin.com/in/phani-marupaka)**

© 2026 Phani Marupaka. All rights reserved.

Unauthorized reproduction, distribution, or modification of this software, in whole or in part, is strictly prohibited under applicable trademark and copyright laws including but not limited to the Digital Millennium Copyright Act (DMCA), the Lanham Act (15 U.S.C. § 1051 et seq.), and equivalent international intellectual property statutes. This software contains embedded provenance markers and attribution watermarks that are protected under 17 U.S.C. § 1202 (integrity of copyright management information). Removal or alteration of such markers constitutes a violation of federal law.

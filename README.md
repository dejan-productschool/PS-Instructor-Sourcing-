# PS Instructor Sourcing

A scoring framework, company ranking, and named-candidate shortlist for recruiting
best-in-class instructors to Product School from the product companies people most admire.

## What's here

```
canvases/                         Source of truth — Cursor Canvas (React) analyses
  instructor-sourcing.canvas.tsx    US company scoring engine + awareness gate
  european-product-leaders.canvas.tsx  European product-led company evaluation
  instructor-candidates.canvas.tsx  Named candidate shortlist from the network
automation/
  generate_instructor_report.py   Builds the standalone HTML report from the canvases
instructor-sourcing-report.html   Generated, self-contained report (open in a browser)
```

## The model

Companies are scored on five 1–5 dimensions — **Craft, Prestige, Bench, AI, Recruit** —
combined into a weighted composite (0–100). Separately, an **Awareness** score (1–5) gates
on brand admiration: a great product org nobody admires doesn't sell a syllabus. The default
headline bar is Awareness ≥ 4.

Candidates are prioritized by `seniority (weighted) + brand admiration + AI relevance`, then
bucketed into **A-list / Strong / Build** tiers.

## Regenerating the report

The HTML report is generated from the canvas files. After editing any canvas:

```bash
python3 automation/generate_instructor_report.py
```

This rewrites `instructor-sourcing-report.html` in place. No dependencies beyond Python 3.

## Note on data

Candidate names, employers, roles, and LinkedIn URLs are as-of a June 2026 export.
Verify current roles before any outreach.

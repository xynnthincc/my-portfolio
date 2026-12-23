# GitHub Repository Audit & Project Curation

**Profile supplied by owner:** <https://github.com/xynnthincc>  
**Audit status:** Pending actual inspection  

## 1. Audit objective

Identify the strongest, most representative projects for the portfolio and document what can be stated accurately about each one. The audit is editorial and technical; it is not a popularity ranking.

## 2. Repository inventory

For each accessible public repository, record:

| Field | What to capture |
|---|---|
| Repository | Exact name and URL |
| Description | Owner-written repository description |
| Visibility | Public/private (do not assume access to private repos) |
| Main language | GitHub-reported language, plus actual source review |
| Frameworks | Verified from manifests and code |
| README quality | Purpose, setup, features, screenshots, status |
| App structure | High-level frontend/backend/data boundaries |
| Build/run | Whether instructions work, if tested |
| Evidence | Relevant files, paths, docs, commits or screenshots |
| Owner role | Confirm with owner; code history is not sufficient alone |
| Status | Active, completed, prototype, archived, unknown |
| Public links | Live demo/docs, if verified |
| Risks/gaps | Missing README, secrets, broken demo, unfinished code |

## 3. Inspection checklist

1. Enumerate repositories visible to the authenticated/available GitHub context.
2. Open each candidate README.
3. Inspect manifests (`package.json`, `go.mod`, `pubspec.yaml`, `composer.json`, etc.).
4. Inspect top-level directory structure.
5. Inspect a small set of representative implementation files to validate stated architecture/features.
6. Inspect screenshots, release notes, deployment configuration, and demo links where present.
7. Check whether the project is a fork, tutorial, school/team assignment, experiment, or individual project when this can be established.
8. Ask the owner to confirm their personal contribution and collaborators.
9. Record evidence and unresolved questions.
10. Draft the public case study only after owner review.

Do not run untrusted repositories or install unknown dependencies merely to inspect them. If execution is required, use an isolated environment and inspect scripts/dependencies first.

## 4. Candidate scoring rubric

Score each dimension from 1–5, with a short evidence note. The score helps compare candidates; it does not replace editorial judgment.

| Dimension | Weight | Evaluation |
|---|---:|---|
| Technical substance | 25% | Meaningful engineering, not just scaffold/configuration |
| Problem and usefulness | 20% | Clear problem, audience, or purpose |
| Owner contribution clarity | 20% | Personal role can be explained and validated |
| Completeness and stability | 15% | Demonstrable state, documentation, working flow |
| Storytelling and visual potential | 10% | Can be explained with real screenshots/diagrams |
| Relevance to desired positioning | 10% | Supports Full-Stack Developer positioning |

Suggested score formula: `weighted_score = Σ(score / 5 × weight)`.

Do not let a high technical score override unverified authorship. A project with unclear contribution cannot be presented as solely built by the owner.

## 5. Project selection

- Target 3–5 selected projects.
- Include variety only when the work genuinely demonstrates different capabilities.
- Prefer fewer strong case studies over many shallow tiles.
- A school, organization, or collaborative project can be included if role and contribution are explained honestly.
- Do not label a project “production-ready” unless verified.
- Do not claim usage, users, adoption, or impact without evidence.

## 6. Audit output template

Create `repository-audit.md` in the implementation repository using this structure:

```md
# Repository Audit

## Audit metadata
- Profile:
- Audit date:
- Access limitations:

## Repository inventory
| Repository | Stack | Status | Owner role confirmed? | Candidate? | Evidence |

## Candidate analysis
### [Repository]
- Purpose:
- Evidence inspected:
- Architecture:
- Verified features:
- Potential case-study angle:
- Owner contribution question:
- Missing assets/facts:
- Risks/limitations:
- Score:

## Recommended selection
1. [Project] — reason

## Items requiring owner confirmation
- [ ] ...
```

## 7. Public-claim rules

Safe when verified:
- “Built with Next.js and TypeScript” when source confirms meaningful use.
- “Implemented authentication flow” when code and owner contribution support the claim.
- “Collaborated on...” when team participation is confirmed.

Unsafe without evidence:
- “Used by thousands.”
- “Increased performance by 80%.”
- “Led a team of 10.”
- “Architected the entire platform.”
- “Production-grade” or “enterprise-ready.”
- “Full ownership” when project was collaborative or based on a template.

## 8. Current known starting point

The owner has previously mentioned **Wellify**, described as a healthy-lifestyle companion with features such as water tracking, BMI calculation, mood/habit tracking, and a Top 10 national competition reference. Treat these as leads for audit, not as verified current repository facts. Confirm repository URL, exact features, implementation stack, award name/placement, individual contribution, and current status before publishing.

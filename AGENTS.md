# AGENTS.md

This file provides guidance to coding agents working with code in this repository.

## Overview

`@claritylabs/cl-sdk` (CL-SDK) is an open infrastructure layer for building AI agents that work with insurance. It is a pure TypeScript library for policy/quote extraction, application processing, query workflows, and agent prompts. It is provider-agnostic via plain callback functions (`GenerateText`, `GenerateObject`) and uses Zod schemas as the source of truth for runtime validation and TypeScript types.

> **Deprecated: extraction pipeline.** The model-driven extraction pipeline (including Docling helpers and evidence audit) will be removed in the next major version. Hosts should run their own parser and section-scoped model extraction, and continue using the source/profile schemas and ACORD taxonomy helpers.

## Commands

```bash
npm run build      # Build ESM + CJS + types via tsup
npm run dev        # Watch mode (tsup --watch)
npm run generate:acord-taxonomy # Regenerate the exact upstream ACORD tables
npm run check:acord-taxonomy    # Verify the generated snapshot is current
npm run typecheck  # Type check only (tsc --noEmit)
npm test           # Run vitest
```

## Architecture

### File Structure

```
src/
  core/           # Provider-agnostic types, retry, concurrency, utilities
  schemas/        # Zod schemas (source of truth for all types)
  extraction/     # Source-tree extraction coordinator, operational profile projection, pdf helpers
  query/          # Agentic query: coordinator, workflow planner, retriever, reasoner, verifier
  application/    # Agentic application processing: coordinator, workflow planner, focused agents, store
  prompts/        # Prompt modules: coordinator/, extractors/, templates/, agent/, application/, query/
  storage/        # DocumentStore + MemoryStore interfaces, SQLite reference impl
  tools/          # Tool definitions
```

### Source-Tree Extraction Pipeline (`src/extraction/`, `src/source/`)

The primary extraction path is v3 source-tree extraction when source spans are available:

1. **Normalize parser input**: hosts pass parser-neutral `SourceSpan[]` from LiteParse, Docling, PDF.js, OCR, or another parser. Spans carry page ranges, table row/cell metadata, parent span IDs, stable text hashes, and optional bounding boxes.
2. **Build source tree** (`source/tree.ts`): deterministic construction creates `DocumentSourceNode[]` for document, page, page group/form/endorsement/section/schedule/clause, table, row, cell, and text levels. Nodes preserve `sourceSpanIds`, page range, bbox, order, and hierarchy path.
3. **Organize labels/groups** (`extraction/source-tree-extractor.ts`): source-text and parser-title rules group existing nodes into declarations, policy forms, endorsements, sections, and schedules. They must not invent node IDs, text, pages, source spans, or bbox locations.
4. **Independent evidence and source coverage** (`source/evidence-ledger.ts`): pure source-span/tree inspection detects labeled critical-fact and coverage candidates and deterministically assigns every nonempty span to core, coverage, both, or catch-all. This ledger is a finalization invariant, never a substitute operational profile; model output cannot alter it. Party-changing endorsements enter both shards.
5. **Operational profile** (`source/operational-profile.ts`): a bounded model pass extracts only product-critical facts: policy metadata, the insured's source-backed operations description, policy-scoped named-insured/producer/insurer/MGA parties and available structured addresses, ACORD lines of business, coverage lines, source-backed carrier product identity, limits, deductibles, premiums, key dates, and endorsement support. The merge layer rejects uncited facts and source IDs that are not present in the current source tree/spans. Keep `linesOfBusiness`, each coverage row's `coverageCode`, and `productIdentity` as distinct classification layers; do not add a parallel `coverageTypes` alias, `coverageOrigin` bucket, or deterministic coverage-origin projection. Do not reintroduce deterministic operational-fact scaffolding.
6. **Optional coverage recovery** (`extraction/coverage-recovery.ts`): when enabled, sketch every source page, discover semantic coverage/schedule/financial regions, and process bounded region batches with `extraction_coverage_recovery`. Merge additively without overwriting primary facts; reject unknown citations and mechanically unsupported values. `runCoverageRecovery` is the public stored-evidence backfill entry point.
7. **Compatibility projection** (`source-tree-extractor.ts`): `result.document`, `documentMetadata`, and `documentOutline` are materialized views over `sourceTree` and `operationalProfile`; complete named-insured, producer, and insurer addresses project into their compatibility fields, while partial and MGA/administrator addresses remain in `operationalProfile.parties`; `result.chunks` is empty on v3 paths.
8. **No raw-PDF fallback** (`coordinator.ts`): extraction fails fast without source spans. Hosts should preprocess documents with LiteParse, Docling, PDF.js, OCR, or another parser before calling the SDK.

Entry point: `createExtractor(config)` returns `{ extract(pdfBase64, documentId?, { sourceSpans }) }`. `source-tree-v1` remains the compatibility default. `source-tree-v2` accepts `extractorVersion` and a `sectionStore`, persists hashed core/coverage/optional-cleanup results, resumes valid completed sections, marks failed sections degraded, and returns a completion manifest containing the full source fingerprint and per-shard coverage map. Activate v2 only after `compareExtractionProtocolCorpus` reports zero critical-fact and coverage-recall regressions on a representative corpus.

For Glass consumption, land SDK changes on `master`/`main` and let the package auto-publish before rolling Glass consumers forward; do not manually publish unless explicitly requested.

### Provider Callbacks (`src/core/types.ts`)

Consumers provide plain callback functions:

- `GenerateText` — `(params: { prompt, system?, maxTokens, providerOptions? }) => Promise<{ text, usage? }>`
- `GenerateObject<T>` — `(params: { prompt, system?, schema: ZodSchema<T>, maxTokens, providerOptions? }) => Promise<{ object: T, usage? }>`
- `EmbedText` — `(text: string) => Promise<number[]>`
- `ConvertPdfToImagesFn` — `(pdfBase64, startPage, endPage) => Promise<Array<{ imageBase64, mimeType }>>`

Important extraction contract:

- `providerOptions.sourceSpans` carries source evidence; the source tree is grouped from parser spans and semantic headings, and operational-profile prompts may extract only from existing source node/span IDs
- `providerOptions.pdfBase64` and `providerOptions.images` are still available to other SDK workflows, but policy extraction should not send raw PDFs or page images as the primary input
- the callback must translate any provider options it supports into actual file/image parts in the provider request
- if usage is omitted by the callback, extraction still works but `usageReporting.callsMissingUsage` will surface that gap
- callbacks may receive `trace` metadata identifying extractor/page range or formatting batch; hosts should preserve it in model-call telemetry

### Key Patterns

- **Parser-grounded hierarchy**: source tree nodes may be reorganized only around existing source node IDs and source span IDs.
- **Operational profile as projection**: policy facts used by products must cite source nodes/spans and should not become the canonical source of wording.
- **Canonical policy taxonomy**: `scripts/generate-acord-taxonomy.mjs` preserves the upstream PilotFish/ACORD `LOBCd` and `CoverageCd` tables exactly, including duplicate and conflicting coverage rows, in `schemas/acord-taxonomy.generated.ts`. Runtime normalization lives in `schemas/lines-of-business.ts` and `schemas/coverage-codes.ts`; the Convex-safe public entrypoint is `@claritylabs/cl-sdk/policy-taxonomy`. Emit all 107 current LOB codes, resolve a coverage description only when it maps to one exact code, keep travel as `TRVL` and commercial cyber/privacy as `CYBER`, and retain `UN` when evidence is ambiguous.
- **Source-span-only extraction**: policy extraction requires caller-provided source spans from LiteParse, Docling, or another preprocessor. Do not reintroduce raw-PDF page-map extraction, form-inventory model calls, or source-tree organizer model calls.
- **Bounded agentic workflows**: prefer deterministic planning with agentic decision points. Use workflow planners/gates to avoid unnecessary extractor, retrieval, lookup, or formatting calls while preserving follow-up paths for edge cases. Operational policy facts are the exception: they are model-extracted and source-validated, not deterministically inferred.
- **Strict schema compatibility**: `toStrictSchema()` auto-transforms Zod schemas before `generateObject` calls.
- **Truthful structured generation**: `safeGenerateObject()` wraps `generateObject` with retry and strictification, then throws typed `ModelGenerationFailure` when attempts are exhausted. The deprecated `fallback` option remains only for 4.x migration. Critical extraction must propagate the typed failure; query/PCE deterministic fallback belongs in explicit caller-side catches that record `execution_source=deterministic_fallback`. Remove the public fallback option only in cl-sdk 5 after every consumer migrates.
- **Output token caps**: `resolveModelBudget()` treats task budgets as preferences/diagnostics. When model capabilities provide `maxOutputTokens`, use that model maximum as the request cap so extraction does not truncate just because a cheap task preference was too low. Only explicit hard constraints should lower the cap.
- **Task-routed model capabilities**: hosts that route SDK tasks to different models must pass `modelCapabilitiesByTaskKind` into `createExtractor(config)`. Do not pass only the generic focused-extraction model capability when operational-profile, coverage-cleanup, review, or lookup calls use specialized routes.
- **Coverage recovery and cleanup**: opt-in recovery owns document-wide additive discovery and must preserve source terminology, source scope, and financial separation. Cleanup runs afterward as one source-backed model pass and applies decisions by original `coverageIndex`; it should repair projection shape, not invent unsupported coverage rows.
- **Token tracking**: `tokenUsage` aggregates available usage values; `usageReporting` tells you how many calls did or did not report usage.

### Query and Application Workflows

- `src/query/workflow.ts` plans query actions. Retrieval is skipped when classification says document lookup is unnecessary, including attachment-only or general questions. When retrieval is needed, `SourceRetriever.searchSourceNodes` is preferred; it returns hierarchy-expanded source-node packets with exact source spans for citations.
- `src/application/workflow.ts` plans optional application actions. Backfill, context auto-fill, document search, batching, lookup, answer parsing, explanations, and next-batch email generation are gated by current state and available stores/context.
## Releases

Versioning and publishing are automated via `semantic-release` and the GitHub Actions release workflow. Do not run `npm publish` locally and do not manually bump `package.json` for a normal SDK release. Commit the SDK change and push the configured release branch; today that branch is `master` because `.releaserc.json` and `.github/workflows/release.yml` both target `master`. If the release branch is renamed later, follow the configured release branch rather than assuming `main`.

When Glass needs a new SDK behavior, push the SDK release branch first and let the workflow publish the package. After npm shows the new version, update both Glass dependency specs that consume `@claritylabs/cl-sdk` together and rerun Glass's SDK alignment check.

### Optional structured decisions

- `core/decisions.ts` owns provider-agnostic `Decide`, `DecisionPolicy`, `parseDecisionPolicy`, and `runDecision<T>`. No router dependency, credentials, or fixed Jev model belongs in the SDK.
- `@claritylabs/cl-sdk/decisions` is the dedicated browser/Convex-safe entry for decision primitives. Keep its runtime graph limited to the core decision modules; root imports can include Node PDF helpers. Run `npm run test:decisions-bundle` to verify the public package boundary.
- `DecideRequest` is the canonical wire shape with required tenant ID. Local `DecisionInput` omits tenancy for a host closure and adds a nonserialized AbortSignal. Responses preserve model version, usage, priced/unpriced cost, and lineage.
- Structured instructions/criteria are JSON entries, never flattened prompt strings. Choice/Score distributions and Noul probabilities remain distinct. `accept` runs only in active mode and is a pure projection; shadow validates eligibility and executes fallback. Side effects belong after the cascade returns.
- Legacy is default. Shadow always returns the existing result. Active families require an evaluation ID and calibrated threshold; synthetic tests cannot qualify activation. Family overrides take precedence over global mode.
- Extraction decisions integrate at cleanup, recovery-region discovery, and per-field verification/repair. Source trees, evidence ledgers, shard coverage, and finalization invariants remain code-owned. Novel extraction, missing candidates, conflicting endorsements, and unsupported values retain reasoning.
- Query decisions preserve exact citation identity and quotes. Application decisions select bounded values; free-form parsing, PDF extraction, email writing, and authorization remain their existing paths.
- Review `DECISIONS.md` for the complete applicability inventory and release gates. Tests validate control flow; measured quality needs held-out representative evidence.

### Final text-evidence audit

`extraction.audit` is an independently qualified optional decision family. The SDK audits the merged, cleaned, recovered profile and materialized document, including resumed runs; prior shard completion is not semantic verification. Use the browser-safe `@claritylabs/cl-sdk/extraction-audit` entry for host reruns and binding validation. Uncited facts require complete supplied text context and explicit receipts; invalid citations, unreadable units, normalization gaps, or incomplete context remain unresolved. `evidenceAudit` binds the exact SDK snapshot and never asserts visual completeness or grants promotion authority. Downstream transformations require another audit or an explicit unaudited scope. See `DECISIONS.md` for limits, bounded repair, and quality-gate behavior.

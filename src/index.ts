// src/index.ts - public barrel exports

// ── Core types ──
export type { GenerateText, GenerateObject, EmbedText, ConvertPdfToImagesFn, TokenUsage, ModelCallReport, PerformanceReport, LogFn, PdfInput } from "./core/types";

// ── Core utilities ──
export { withRetry } from "./core/retry";
export { pLimit } from "./core/concurrency";
export { stripFences } from "./core/strip-fences";
export { sanitizeNulls } from "./core/sanitize";
export { ModelGenerationFailure, safeGenerateObject } from "./core/safe-generate";
export type {
  ModelGenerationFailureOptions,
  SafeGenerateOptions,
  SafeGenerateParams,
} from "./core/safe-generate";
export { toStrictSchema } from "./core/strict-schema";
export { createPipelineContext } from "./core/pipeline";
export type { PipelineCheckpoint, PipelineContext, PipelineContextOptions } from "./core/pipeline";
export { resolveModelBudget } from "./core/model-budget";
export type { ModelBudgetConstraint, ModelBudgetResolution, ModelCapabilities, ModelTaskKind, ResolveModelBudgetParams } from "./core/model-budget";

// ── Schemas (Zod) + derived types ──
export * from "./schemas/enums";
export * from "./schemas/lines-of-business";
export * from "./schemas/coverage-codes";
export * from "./schemas/shared";
export * from "./schemas/coverage";
export * from "./schemas/endorsement";
export * from "./schemas/exclusion";
export * from "./schemas/condition";
export * from "./schemas/parties";
export * from "./schemas/financial";
export * from "./schemas/loss-history";
export * from "./schemas/underwriting";
export * from "./schemas/declarations/index";
export * from "./schemas/document";
export * from "./schemas/platform";
export * from "./schemas/pce";
export type { ContextKeyMapping } from "./schemas/context-keys";
export { CONTEXT_KEY_MAP } from "./schemas/context-keys";

// ── Case workflow primitives ──
export * from "./case";

// ── Extraction pipeline ──
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export { createExtractor } from "./extraction/coordinator";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type { ExtractorConfig, ExtractionInput, ExtractionResult, ExtractOptions } from "./extraction/coordinator";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export { runSourceTreeExtraction } from "./extraction/source-tree-extractor";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export {
  compareExtractionProtocolCorpus,
  compareExtractionProtocolFixture,
} from "./extraction/protocol-comparison";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type {
  ExtractionCompletionManifest,
  ExtractionProtocolVersion,
  ExtractionSectionId,
  ExtractionSectionResult,
  ExtractionSectionStore,
  ExtractionV3Result,
} from "./extraction/source-tree-extractor";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type {
  ExtractionProtocolCorpusComparison,
  ExtractionProtocolFixture,
  ExtractionProtocolFixtureComparison,
} from "./extraction/protocol-comparison";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export { runCoverageRecovery } from "./extraction/coverage-recovery";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type {
  CoverageRecoveryDiagnostics,
  CoverageRecoveryResult,
} from "./extraction/coverage-recovery";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type {
  DoclingDocumentLike,
  DoclingExtractionInput,
  DoclingItemLike,
  DoclingNodeLike,
  DoclingNormalizedUnit,
  DoclingProvenanceLike,
  NormalizedDoclingDocument,
} from "./extraction/docling";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export {
  buildDoclingProviderOptions,
  getDoclingPageRangeText,
  isDoclingExtractionInput,
  mergeSourceSpans,
  normalizeDoclingDocument,
} from "./extraction/docling";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export { chunkDocument } from "./extraction/chunking";

// ── PDF operations ──
export {
  getAcroFormFields,
  fillAcroForm,
  overlayTextOnPdf,
  extractPageRange,
  getPdfPageCount,
  pdfInputToBytes,
  pdfInputToBase64,
  isFileReference,
  getFileIdentifier,
  buildPdfProviderOptions,
} from "./extraction/pdf";
export type { AcroFormFieldInfo, FieldMapping, TextOverlay } from "./extraction/pdf";

// ── Storage interfaces ──
export type { DocumentStore, MemoryStore } from "./storage/interfaces";
export type { DocumentChunk, ConversationTurn, ChunkFilter, DocumentFilters } from "./storage/chunk-types";

// ── Source spans ──
export * from "./source";

// ── Agent prompts ──
export {
  buildAgentSystemPrompt,
  buildIdentityPrompt,
  buildSafetyPrompt,
  buildFormattingPrompt,
  buildCoverageGapPrompt,
  buildCoiRoutingPrompt,
  buildQuotesPoliciesPrompt,
  buildConversationMemoryGuidance,
  buildIntentPrompt,
} from "./prompts/agent/index";

// ── Application pipeline ──
export { createApplicationPipeline } from "./application/coordinator";
export type {
  ApplicationPipelineConfig,
  ApplicationNextQuestions,
  BuildApplicationPacketInput,
  BuildApplicationPacketResult,
  ContextProposalResult,
  CreateApplicationRunInput,
  ProcessApplicationInput,
  ProcessApplicationResult,
  ProcessReplyInput,
  ProcessReplyResult,
} from "./application/types";
export type {
  ApplicationStore,
  ApplicationListFilters,
  ApplicationTemplateListFilters,
  ApplicationTemplateStore,
  BackfillProvider,
  PriorAnswer,
} from "./application/store";
export {
  applyApplicationAnswers,
  buildApplicationPacket,
  createApplicationRun,
  extractQuestionGraphFromFields,
  planNextApplicationQuestions,
  proposeContextWrites,
  validateApplicationPacket,
} from "./application/intake";
export {
  buildQuestionGraphFromFields,
  flattenQuestionGraph,
  getActiveApplicationFields,
  getNextApplicationQuestions,
  normalizeApplicationQuestionGraph,
} from "./application/question-graph";
export * from "./schemas/application";

// ── Application prompts (for advanced use) ──
export * from "./prompts/application/index";

// ── Query agent pipeline ──
export { createQueryAgent } from "./query/coordinator";
export type { QueryConfig, QueryInput, QueryOutput } from "./query/types";
export * from "./schemas/query";

// ── Query prompts ──
export { buildQueryClassifyPrompt } from "./prompts/query/classify";
export { buildInterpretAttachmentPrompt } from "./prompts/query/interpret-attachment";
export { buildReasonPrompt } from "./prompts/query/reason";
export { buildVerifyPrompt } from "./prompts/query/verify";
export { buildRespondPrompt } from "./prompts/query/respond";

// ── Policy change endorsement (PCE) MVP ──
export {
  buildPceSubmissionPacket,
  collectPceEvidenceSources,
  createPceAgent,
  selectPceExecutionMode,
  stablePolicyChangeItemId,
  validatePceItems,
} from "./pce";
export {
  buildPceQualityReport,
} from "./pce/quality";
export type {
  PceAgentConfig,
  PceExecutionModePreference,
  ProcessPceChangeRequestInput,
  ProcessPceChangeRequestResult,
  ProcessPceReplyInput,
  ProcessPceReplyResult,
  GeneratePceSubmissionPacketInput,
} from "./pce";
export type { PceQualityGateStatus, PceQualityReport } from "./pce/quality";
export * from "./prompts/pce";

// ── Intent classification ──
export { buildClassifyMessagePrompt } from "./prompts/intent";

// ── Tool definitions ──
export type { ToolDefinition } from "./tools/definitions";
export { DOCUMENT_LOOKUP_TOOL, COI_GENERATION_TOOL, COVERAGE_COMPARISON_TOOL, AGENT_TOOLS } from "./tools/definitions";

// ── Extraction prompts (for advanced use) ──
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export { getExtractor } from "./prompts/extractors/index";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export type { ExtractorDef } from "./prompts/extractors/index";
export { getTemplate } from "./prompts/templates/index";
export type { DocumentTemplate } from "./prompts/templates/index";

export * from "./core/decisions";
export * from "./core/decision-questions";

export * from "./core/decision-validation";
export * from "./core/decision-evaluation";
/** @deprecated Hosts should run their own section-scoped extraction; this pipeline will be removed in the next major version. */
export * from "./extraction/evidence-audit";

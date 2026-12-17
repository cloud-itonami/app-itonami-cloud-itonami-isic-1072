import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRawMaterialIntake = defineObject({
  apiName: "RawMaterialIntake",
  displayName: "Raw Material Intake",
  pluralDisplayName: "Raw Material Intakes",
  description: "Represents a cane or beet delivery batch received at the plant gate, tracking origin, weight, quality metrics, and compliance status prior to processing.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    sourceOrigin: str(),
    weightTonnes: dbl(),
    moistureContent: dbl(),
    polarityBrix: dbl(),
    receivedAt: ts(),
    complianceCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhase = defineObject({
  apiName: "ProcessPhase",
  displayName: "Process Phase",
  pluralDisplayName: "Process Phases",
  description: "A discrete stage in the sugar manufacturing pipeline (extraction, clarification, evaporation, crystallization, centrifuging, inspection) with associated parameters and status.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorApproved: bool(),
    intakeId: str(),
    sessionId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A recorded quality inspection event covering moisture, polarization, color, ash content, granulation, and SO2 residue measurements on a product batch.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    batchReference: str(),
    moisturePercent: dbl(),
    polarizationBrix: dbl(),
    colorIcumsa: int(),
    ashContentPercent: dbl(),
    so2ResiduePpm: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing decisions, approvals, holds, and escalations made during the manufacturing coordination flow.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorIdentity: str(),
    governorVerdict: str(),
    reasoningTrace: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductBatch = defineObject({
  apiName: "FinishedProductBatch",
  displayName: "Finished Product Batch",
  pluralDisplayName: "Finished Product Batchs",
  description: "A completed batch of refined sugar ready for labeling, packaging, and logistics dispatch, with full traceability from intake to inspection.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productGrade: str(),
    totalWeightTonnes: dbl(),
    sulfiteLabelingRequired: bool(),
    logisticsDispatched: bool(),
    dispatchedAt: ts(),
    traceabilityChain: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "A sealed LLM advisor session that generates recommendations for manufacturing operations, bounded by the governor's enforcement constraints.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    modelProfile: str(),
    recommendation: str(),
    confidenceScore: dbl(),
    sealed: bool(),
    governorEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeFeedsPhase = defineLink({
  apiName: "intakeFeedsPhase",
  one: {
    object: objRawMaterialIntake,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "intakes",
      displayName: "intakes",
      pluralDisplayName: "intakes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkPhaseProducesBatch = defineLink({
  apiName: "phaseProducesBatch",
  one: {
    object: objProcessPhase,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductBatch,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkBatchInspectedBy = defineLink({
  apiName: "batchInspectedBy",
  one: {
    object: objFinishedProductBatch,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkSessionAdvisedForPhase = defineLink({
  apiName: "sessionAdvisedForPhase",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkLedgerRecordsEntry = defineLink({
  apiName: "ledgerRecordsEntry",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterRawMaterialIntake = defineCreateObjectAction({
  objectType: objRawMaterialIntake,
  apiName: "register-raw-material-intake",
  displayName: "Register Raw Material Intake",
  description: "Registers a new cane or beet delivery batch into the intake record with initial quality metrics and compliance status.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    sourceOrigin: reqStr(),
    weightTonnes: reqDbl(),
    moistureContent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcessPhase = defineCreateObjectAction({
  objectType: objProcessPhase,
  apiName: "advance-process-phase",
  displayName: "Advance Process Phase",
  description: "Transitions a process phase from pending to active or completed status, subject to governor approval and advisor recommendation.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Logs a quality inspection event with moisture, polarization, color, ash, SO2 residue, and granulation measurements against a product batch.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    batchReference: reqStr(),
    moisturePercent: reqDbl(),
    polarizationBrix: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the append-only audit ledger recording a decision, approval, hold, or escalation event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedBatch = defineCreateObjectAction({
  objectType: objFinishedProductBatch,
  apiName: "dispatch-finished-batch",
  displayName: "Dispatch Finished Batch",
  description: "Marks a finished product batch as dispatched for logistics, triggering sulfite labeling if required and recording the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productGrade: reqStr(),
    totalWeightTonnes: reqDbl(),
    sulfiteLabelingRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAdvisorSession = defineCreateObjectAction({
  objectType: objAdvisorSession,
  apiName: "initiate-advisor-session",
  displayName: "Initiate Advisor Session",
  description: "Creates a new sealed LLM advisor session for a manufacturing operation, bounded by governor enforcement constraints.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    modelProfile: reqStr(),
    recommendation: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

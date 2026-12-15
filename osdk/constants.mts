export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1072" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sugarmanufacturingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1072" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sugar Manufacturing Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for autonomous, compliant coordination of sugar-manufacturing plant operations from cane/beet intake through crystallization to finished-product logistics, with sealed advisor, indep" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sugar-manufacturing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawMaterialIntake": "intakeId",
  "ProcessPhase": "phaseId",
  "QualityInspection": "inspectionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "FinishedProductBatch": "batchId",
  "AdvisorSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "register-raw-material-intake": {
    "objectType": "RawMaterialIntake",
    "primaryKey": "intakeId"
  },
  "advance-process-phase": {
    "objectType": "ProcessPhase",
    "primaryKey": "phaseId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "dispatch-finished-batch": {
    "objectType": "FinishedProductBatch",
    "primaryKey": "batchId"
  },
  "initiate-advisor-session": {
    "objectType": "AdvisorSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

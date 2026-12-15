export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sos" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sos-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sosvisualizationscaffold" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSos" as const;
export const ONTOLOGY_DISPLAY_NAME = "System-of-Systems Visualization Scaffold Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the scaffold extraction, custody, and verification lifecycle of the sos system-of-systems visualization application derived from etzhayyim/root." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sos-visualization-scaffold-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScaffoldArtifact": "artifactId",
  "CustodyRecord": "custodyId",
  "VerificationCheck": "checkId",
  "BlueprintDefinition": "blueprintId",
  "MigrationEntry": "migrationId",
  "SvelteComponent": "componentId"
} as const;
export const ACTION_BINDINGS = {
  "verify-custody-integrity": {
    "objectType": "CustodyRecord",
    "primaryKey": "custodyId"
  },
  "run-documentation-check": {
    "objectType": "VerificationCheck",
    "primaryKey": "checkId"
  },
  "register-scaffold-artifact": {
    "objectType": "ScaffoldArtifact",
    "primaryKey": "artifactId"
  },
  "update-migration-state": {
    "objectType": "MigrationEntry",
    "primaryKey": "migrationId"
  },
  "flag-component-status": {
    "objectType": "SvelteComponent",
    "primaryKey": "componentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

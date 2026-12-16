export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sos" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sos-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamisosscaffold" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSos" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami SOS Scaffold Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for tracking scaffold artifacts, custody records, migration entries, and verification checks within the etzhayyim system-of-systems visualisation application." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiSosScaffoldToRepositoryAnchor",
    "fromObject": "ScaffoldArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiSosScaffoldToCanonicalParent",
    "fromObject": "ScaffoldArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-sos-scaffold-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScaffoldArtifact": "entityId",
  "CustodyRecord": "entityId",
  "MigrationEntry": "entityId",
  "VerificationCheck": "entityId",
  "SvelteComponent": "entityId",
  "BlueprintDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-component-status": {
    "objectType": "SvelteComponent",
    "primaryKey": "entityId"
  },
  "register-scaffold-artifact": {
    "objectType": "ScaffoldArtifact",
    "primaryKey": "entityId"
  },
  "run-documentation-check": {
    "objectType": "VerificationCheck",
    "primaryKey": "entityId"
  },
  "update-migration-state": {
    "objectType": "MigrationEntry",
    "primaryKey": "entityId"
  },
  "verify-custody-integrity": {
    "objectType": "CustodyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

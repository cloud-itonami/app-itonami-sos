import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sos under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScaffoldArtifact = defineObject({
  apiName: "ScaffoldArtifact",
  displayName: "Scaffold Artifact",
  pluralDisplayName: "Scaffold Artifacts",
  description: "A tracked file inherited or added during the scaffold extraction from etzhayyim/root.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    filePath: str(),
    origin: str(),
    byteSize: int(),
    extractionDate: ts(),
    blueprintId: str(),
    checkId: str(),
    migrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "A custody verification entry confirming that inherited and added files remain unmodified.",
  primaryKeyPropertyApiName: "custodyId",
  titlePropertyApiName: "custodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    custodyId: str(),
    verifiedAt: ts(),
    inheritedCount: int(),
    addedCount: int(),
    isIntact: bool(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "Verification Check",
  pluralDisplayName: "Verification Checks",
  description: "A machine-executable check defined in verify-docs-claims.cljk to validate documentation claims.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    claimText: str(),
    result: str(),
    runDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "The blueprint.edn classification record defining the domain and ISIC code for the scaffold.",
  primaryKeyPropertyApiName: "blueprintId",
  titlePropertyApiName: "blueprintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    blueprintName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationEntry = defineObject({
  apiName: "MigrationEntry",
  displayName: "Migration Entry",
  pluralDisplayName: "Migration Entrys",
  description: "An entry in migration.edn tracking allowed additions and migration state.",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    allowedAdditions: str(),
    migrationState: str(),
    migratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvelteComponent = defineObject({
  apiName: "SvelteComponent",
  displayName: "Svelte Component",
  pluralDisplayName: "Svelte Components",
  description: "A Svelte source file within the appview scaffold, tracked for executability status.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentPath: str(),
    lineCount: int(),
    isExecutable: bool(),
    lastModified: ts(),
    blueprintId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsScaffoldArtifact = defineLink({
  apiName: "containsScaffoldArtifact",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "scaffoldArtifacts",
      displayName: "scaffoldArtifacts",
      pluralDisplayName: "scaffoldArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const linkVerifiedByCustodyRecord = defineLink({
  apiName: "verifiedByCustodyRecord",
  one: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyRecord,
    metadata: {
      apiName: "scaffoldArtifact",
      displayName: "scaffoldArtifact",
      pluralDisplayName: "scaffoldArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkChecksClaim = defineLink({
  apiName: "checksClaim",
  one: {
    object: objVerificationCheck,
    metadata: {
      apiName: "checkedArtifacts",
      displayName: "checkedArtifacts",
      pluralDisplayName: "checkedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "verificationCheck",
      displayName: "verificationCheck",
      pluralDisplayName: "verificationCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkPermitsAddition = defineLink({
  apiName: "permitsAddition",
  one: {
    object: objMigrationEntry,
    metadata: {
      apiName: "permittedArtifacts",
      displayName: "permittedArtifacts",
      pluralDisplayName: "permittedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "migrationEntry",
      displayName: "migrationEntry",
      pluralDisplayName: "migrationEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "migrationId",
});

export const linkHostsComponent = defineLink({
  apiName: "hostsComponent",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "svelteComponents",
      displayName: "svelteComponents",
      pluralDisplayName: "svelteComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvelteComponent,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const actionVerifyCustodyIntegrity = defineCreateObjectAction({
  objectType: objCustodyRecord,
  apiName: "verify-custody-integrity",
  displayName: "Verify Custody Integrity",
  description: "Re-run the custody verification to confirm that all 14 inherited and 2 added files remain unmodified since extraction.",
  status: "active",
  parameterConfiguration: {
    custodyId: reqStr(),
    verifiedAt: reqTs(),
    inheritedCount: reqInt(),
    addedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDocumentationCheck = defineCreateObjectAction({
  objectType: objVerificationCheck,
  apiName: "run-documentation-check",
  displayName: "Run Documentation Claim Check",
  description: "Execute a single documentation claim verification via docs/verify-docs-claims.cljk and record the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    claimText: reqStr(),
    result: reqStr(),
    runDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterScaffoldArtifact = defineCreateObjectAction({
  objectType: objScaffoldArtifact,
  apiName: "register-scaffold-artifact",
  displayName: "Register Scaffold Artifact",
  description: "Register a new file artifact with its origin (inherited or added) and byte size for custody tracking.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    filePath: reqStr(),
    origin: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMigrationState = defineCreateObjectAction({
  objectType: objMigrationEntry,
  apiName: "update-migration-state",
  displayName: "Update Migration State",
  description: "Transition the migration entry state and record the timestamp of the last state change.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    allowedAdditions: reqStr(),
    migrationState: reqStr(),
    migratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComponentStatus = defineCreateObjectAction({
  objectType: objSvelteComponent,
  apiName: "flag-component-status",
  displayName: "Flag Component Executability",
  description: "Update whether a Svelte component is executable based on dependency resolution status.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentPath: reqStr(),
    lineCount: reqInt(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

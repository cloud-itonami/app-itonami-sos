import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScaffoldArtifact = defineObject({
  apiName: "ScaffoldArtifact",
  displayName: "Scaffold Artifact",
  pluralDisplayName: "Scaffold Artifacts",
  description: "A tracked file or component extracted from the upstream etzhayyim/root repository during scaffold generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    origin: str(),
    byteSize: int(),
    extractionTimestamp: ts(),
    isExecutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "An immutable record binding a scaffold artifact to a specific custody state and validation digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    custodyTimestamp: ts(),
    integrityScore: dbl(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationEntry = defineObject({
  apiName: "MigrationEntry",
  displayName: "Migration Entry",
  pluralDisplayName: "Migration Entrys",
  description: "A record tracking allowed additions or changes permitted by migration.edn during scaffold extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    changeType: str(),
    allowedBy: str(),
    migrationTimestamp: ts(),
    isReversible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "Verification Check",
  pluralDisplayName: "Verification Checks",
  description: "A machine-executable documentation or custody verification step run via verify-docs-claims.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    status: str(),
    lastRunTimestamp: ts(),
    failureCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvelteComponent = defineObject({
  apiName: "SvelteComponent",
  displayName: "Svelte Component",
  pluralDisplayName: "Svelte Components",
  description: "A Svelte frontend component tracked within the appview scaffold, representing the visualisation layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    lineCount: int(),
    isMounted: bool(),
    buildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "Top-level blueprint metadata from blueprint.edn defining the domain classification and ISIC code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    creationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScaffoldArtifactHasCustodyRecord = defineLink({
  apiName: "scaffoldArtifactHasCustodyRecord",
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
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationEntryAffectsScaffoldArtifact = defineLink({
  apiName: "migrationEntryAffectsScaffoldArtifact",
  one: {
    object: objMigrationEntry,
    metadata: {
      apiName: "affectedScaffoldArtifacts",
      displayName: "affectedScaffoldArtifacts",
      pluralDisplayName: "affectedScaffoldArtifacts",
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
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationCheckValidatesCustodyRecord = defineLink({
  apiName: "verificationCheckValidatesCustodyRecord",
  one: {
    object: objVerificationCheck,
    metadata: {
      apiName: "validatedCustodyRecords",
      displayName: "validatedCustodyRecords",
      pluralDisplayName: "validatedCustodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyRecord,
    metadata: {
      apiName: "verificationCheck",
      displayName: "verificationCheck",
      pluralDisplayName: "verificationCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSvelteComponentBelongsToScaffoldArtifact = defineLink({
  apiName: "svelteComponentBelongsToScaffoldArtifact",
  one: {
    object: objSvelteComponent,
    metadata: {
      apiName: "svelteComponents",
      displayName: "svelteComponents",
      pluralDisplayName: "svelteComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "scaffoldArtifact",
      displayName: "scaffoldArtifact",
      pluralDisplayName: "scaffoldArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintDefinitionGovernsScaffoldArtifact = defineLink({
  apiName: "blueprintDefinitionGovernsScaffoldArtifact",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "governedScaffoldArtifacts",
      displayName: "governedScaffoldArtifacts",
      pluralDisplayName: "governedScaffoldArtifacts",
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiSosScaffoldToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSosScaffoldGovernedRecords",
      displayName: "itonamiSosScaffoldGovernedRecords",
      pluralDisplayName: "itonamiSosScaffoldGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiSosScaffoldToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSosScaffoldDomainItems",
      displayName: "itonamiSosScaffoldDomainItems",
      pluralDisplayName: "itonamiSosScaffoldDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFlagComponentStatus = defineCreateObjectAction({
  objectType: objSvelteComponent,
  apiName: "flag-component-status",
  displayName: "Flag Component Status",
  description: "Updates the isMounted flag on a Svelte component to reflect its current runtime state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    lineCount: reqInt(),
    isMounted: reqBool(),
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
  description: "Registers a new file or component as a tracked scaffold artifact with origin and byte-size metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionRunDocumentationCheck = defineCreateObjectAction({
  objectType: objVerificationCheck,
  apiName: "run-documentation-check",
  displayName: "Run Documentation Check",
  description: "Executes a documentation verification step and updates the check status and lastRunTimestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    status: reqStr(),
    lastRunTimestamp: reqTs(),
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
  description: "Advances the migration entry state, recording whether the change is reversible and updating the timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    changeType: reqStr(),
    allowedBy: reqStr(),
    migrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustodyIntegrity = defineCreateObjectAction({
  objectType: objCustodyRecord,
  apiName: "verify-custody-integrity",
  displayName: "Verify Custody Integrity",
  description: "Recomputes the validation digest and integrity score for a custody record to confirm admission binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    custodyTimestamp: reqTs(),
    integrityScore: reqDbl(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BlueprintDefinition } from './BlueprintDefinition.js';
import type { CustodyRecord } from './CustodyRecord.js';
import type { VerificationCheck } from './VerificationCheck.js';
import type { MigrationEntry } from './MigrationEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ScaffoldArtifact {
  export type PropertyKeys =
    | 'artifactId'
    | 'blueprintId'
    | 'byteSize'
    | 'checkId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractionDate'
    | 'filePath'
    | 'governanceStatus'
    | 'migrationId'
    | 'origin'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly blueprintDefinition: $SingleLinkAccessor<BlueprintDefinition>;
    readonly custodyRecords: CustodyRecord.ObjectSet;
    readonly migrationEntry: $SingleLinkAccessor<MigrationEntry>;
    readonly verificationCheck: $SingleLinkAccessor<VerificationCheck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ByteSize'
     */
    readonly byteSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExtractionDate'
     */
    readonly extractionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilePath'
     */
    readonly filePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MigrationId'
     */
    readonly migrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Origin'
     */
    readonly origin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ScaffoldArtifact, ScaffoldArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScaffoldArtifact.Props = keyof ScaffoldArtifact.Props,
  > = $Osdk.Instance<ScaffoldArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScaffoldArtifact.Props = keyof ScaffoldArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScaffoldArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScaffoldArtifact';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScaffoldArtifact.ObjectSet;
    props: ScaffoldArtifact.Props;
    linksType: ScaffoldArtifact.Links;
    strictProps: ScaffoldArtifact.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'ScaffoldArtifact';
    description: 'A tracked file inherited or added during the scaffold extraction from etzhayyim/root.';
    displayName: 'Scaffold Artifact';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      blueprintDefinition: $ObjectMetadata.Link<BlueprintDefinition, false>;
      custodyRecords: $ObjectMetadata.Link<CustodyRecord, true>;
      migrationEntry: $ObjectMetadata.Link<MigrationEntry, false>;
      verificationCheck: $ObjectMetadata.Link<VerificationCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ByteSize'
       */
      byteSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExtractionDate'
       */
      extractionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilePath'
       */
      filePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MigrationId'
       */
      migrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Origin'
       */
      origin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ScaffoldArtifact';
    status: 'ACTIVE';
    titleProperty: 'artifactId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScaffoldArtifact = {
  type: 'object',
  apiName: 'ScaffoldArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScaffoldArtifact',
  },
} satisfies ScaffoldArtifact & { internalDoNotUseMetadata: { rid: string } } as ScaffoldArtifact;

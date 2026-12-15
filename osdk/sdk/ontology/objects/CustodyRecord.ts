import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScaffoldArtifact } from './ScaffoldArtifact.js';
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

export namespace CustodyRecord {
  export type PropertyKeys =
    | 'addedCount'
    | 'artifactId'
    | 'createdAt'
    | 'custodyId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inheritedCount'
    | 'isIntact'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly scaffoldArtifact: $SingleLinkAccessor<ScaffoldArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AddedCount'
     */
    readonly addedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodyId'
     */
    readonly custodyId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InheritedCount'
     */
    readonly inheritedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsIntact'
     */
    readonly isIntact: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CustodyRecord, CustodyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyRecord.Props = keyof CustodyRecord.Props,
  > = $Osdk.Instance<CustodyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyRecord.Props = keyof CustodyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustodyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustodyRecord';
  primaryKeyApiName: 'custodyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustodyRecord.ObjectSet;
    props: CustodyRecord.Props;
    linksType: CustodyRecord.Links;
    strictProps: CustodyRecord.StrictProps;
    requiredProps: 'custodyId';
    apiName: 'CustodyRecord';
    description: 'A custody verification entry confirming that inherited and added files remain unmodified.';
    displayName: 'Custody Record';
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
      scaffoldArtifact: $ObjectMetadata.Link<ScaffoldArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'custodyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AddedCount'
       */
      addedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodyId'
       */
      custodyId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InheritedCount'
       */
      inheritedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsIntact'
       */
      isIntact: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.CustodyRecord';
    status: 'ACTIVE';
    titleProperty: 'custodyId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustodyRecord = {
  type: 'object',
  apiName: 'CustodyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'custodyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustodyRecord',
  },
} satisfies CustodyRecord & { internalDoNotUseMetadata: { rid: string } } as CustodyRecord;

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagComponentStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMounted: {
      displayName: 'IsMounted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the isMounted flag on a Svelte component to reflect its current runtime state.
   */
  export interface Params {
    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMounted: ActionParam.PrimitiveType<'boolean'>;

    readonly lineCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the isMounted flag on a Svelte component to reflect its current runtime state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagComponentStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagComponentStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the isMounted flag on a Svelte component to reflect its current runtime state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMounted
 * @param {ActionParam.PrimitiveType<"integer">} lineCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagComponentStatus extends ActionDefinition<flagComponentStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagComponentStatus';
    description: 'Updates the isMounted flag on a Svelte component to reflect its current runtime state.';
    displayName: 'Flag Component Status';
    modifiedEntities: {
      SvelteComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: flagComponentStatus.ParamsDefinition;
    rid: 'ri.action.flag-component-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-component-status';

    signatures: flagComponentStatus.Signatures;
  };
  apiName: 'flagComponentStatus';
  type: 'action';
  unsanitizedApiName: 'flag-component-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagComponentStatus: flagComponentStatus = {
  apiName: 'flagComponentStatus',
  type: 'action',
  unsanitizedApiName: 'flag-component-status',
  osdkMetadata: $osdkMetadata,
};

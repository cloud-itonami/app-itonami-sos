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
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentPath: {
      displayName: 'ComponentPath';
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
    isExecutable: {
      displayName: 'IsExecutable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Update whether a Svelte component is executable based on dependency resolution status.
   */
  export interface Params {
    readonly blueprintId?: ActionParam.PrimitiveType<'string'> | null;

    readonly componentId: ActionParam.PrimitiveType<'string'>;

    readonly componentPath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecutable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update whether a Svelte component is executable based on dependency resolution status.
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
 * Update whether a Svelte component is executable based on dependency resolution status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blueprintId]
 * @param {ActionParam.PrimitiveType<"string">} componentId
 * @param {ActionParam.PrimitiveType<"string">} componentPath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExecutable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} lineCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagComponentStatus extends ActionDefinition<flagComponentStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagComponentStatus';
    description: 'Update whether a Svelte component is executable based on dependency resolution status.';
    displayName: 'Flag Component Executability';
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

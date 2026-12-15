import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMigrationState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedAdditions: {
      displayName: 'AllowedAdditions';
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
    migratedAt: {
      displayName: 'MigratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationState: {
      displayName: 'MigrationState';
      multiplicity: false;
      nullable: false;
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
   * Transition the migration entry state and record the timestamp of the last state change.
   */
  export interface Params {
    readonly allowedAdditions: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly migratedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly migrationState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the migration entry state and record the timestamp of the last state change.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMigrationState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMigrationState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the migration entry state and record the timestamp of the last state change.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedAdditions
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} migratedAt
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} migrationState
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMigrationState extends ActionDefinition<updateMigrationState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMigrationState';
    description: 'Transition the migration entry state and record the timestamp of the last state change.';
    displayName: 'Update Migration State';
    modifiedEntities: {
      MigrationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMigrationState.ParamsDefinition;
    rid: 'ri.action.update-migration-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-migration-state';

    signatures: updateMigrationState.Signatures;
  };
  apiName: 'updateMigrationState';
  type: 'action';
  unsanitizedApiName: 'update-migration-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMigrationState: updateMigrationState = {
  apiName: 'updateMigrationState',
  type: 'action',
  unsanitizedApiName: 'update-migration-state',
  osdkMetadata: $osdkMetadata,
};

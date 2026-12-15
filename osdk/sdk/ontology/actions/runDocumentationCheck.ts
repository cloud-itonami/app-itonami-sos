import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runDocumentationCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimText: {
      displayName: 'ClaimText';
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
    result: {
      displayName: 'Result';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runDate: {
      displayName: 'RunDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Execute a single documentation claim verification via docs/verify-docs-claims.cljk and record the result.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly runDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a single documentation claim verification via docs/verify-docs-claims.cljk and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runDocumentationCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runDocumentationCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a single documentation claim verification via docs/verify-docs-claims.cljk and record the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"timestamp">} runDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runDocumentationCheck extends ActionDefinition<runDocumentationCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runDocumentationCheck';
    description: 'Execute a single documentation claim verification via docs/verify-docs-claims.cljk and record the result.';
    displayName: 'Run Documentation Claim Check';
    modifiedEntities: {
      VerificationCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runDocumentationCheck.ParamsDefinition;
    rid: 'ri.action.run-documentation-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-documentation-check';

    signatures: runDocumentationCheck.Signatures;
  };
  apiName: 'runDocumentationCheck';
  type: 'action';
  unsanitizedApiName: 'run-documentation-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runDocumentationCheck: runDocumentationCheck = {
  apiName: 'runDocumentationCheck',
  type: 'action',
  unsanitizedApiName: 'run-documentation-check',
  osdkMetadata: $osdkMetadata,
};

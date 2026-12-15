import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCustodyIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedCount: {
      displayName: 'AddedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyId: {
      displayName: 'CustodyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inheritedCount: {
      displayName: 'InheritedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isIntact: {
      displayName: 'IsIntact';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Re-run the custody verification to confirm that all 14 inherited and 2 added files remain unmodified since extraction.
   */
  export interface Params {
    readonly addedCount: ActionParam.PrimitiveType<'integer'>;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inheritedCount: ActionParam.PrimitiveType<'integer'>;

    readonly isIntact?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-run the custody verification to confirm that all 14 inherited and 2 added files remain unmodified since extraction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCustodyIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCustodyIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-run the custody verification to confirm that all 14 inherited and 2 added files remain unmodified since extraction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} addedCount
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} custodyId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} inheritedCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isIntact]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyCustodyIntegrity extends ActionDefinition<verifyCustodyIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCustodyIntegrity';
    description: 'Re-run the custody verification to confirm that all 14 inherited and 2 added files remain unmodified since extraction.';
    displayName: 'Verify Custody Integrity';
    modifiedEntities: {
      CustodyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCustodyIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-custody-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-custody-integrity';

    signatures: verifyCustodyIntegrity.Signatures;
  };
  apiName: 'verifyCustodyIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-custody-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCustodyIntegrity: verifyCustodyIntegrity = {
  apiName: 'verifyCustodyIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-custody-integrity',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerScaffoldArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checkId: {
      displayName: 'CheckId';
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
    extractionDate: {
      displayName: 'ExtractionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    filePath: {
      displayName: 'FilePath';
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
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    origin: {
      displayName: 'Origin';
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
   * Register a new file artifact with its origin (inherited or added) and byte size for custody tracking.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly blueprintId?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly migrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly origin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new file artifact with its origin (inherited or added) and byte size for custody tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerScaffoldArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerScaffoldArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new file artifact with its origin (inherited or added) and byte size for custody tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} [blueprintId]
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractionDate]
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [migrationId]
 * @param {ActionParam.PrimitiveType<"string">} origin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerScaffoldArtifact extends ActionDefinition<registerScaffoldArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerScaffoldArtifact';
    description: 'Register a new file artifact with its origin (inherited or added) and byte size for custody tracking.';
    displayName: 'Register Scaffold Artifact';
    modifiedEntities: {
      ScaffoldArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerScaffoldArtifact.ParamsDefinition;
    rid: 'ri.action.register-scaffold-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-scaffold-artifact';

    signatures: registerScaffoldArtifact.Signatures;
  };
  apiName: 'registerScaffoldArtifact';
  type: 'action';
  unsanitizedApiName: 'register-scaffold-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerScaffoldArtifact: registerScaffoldArtifact = {
  apiName: 'registerScaffoldArtifact',
  type: 'action',
  unsanitizedApiName: 'register-scaffold-artifact',
  osdkMetadata: $osdkMetadata,
};

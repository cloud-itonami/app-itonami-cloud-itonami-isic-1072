import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRawMaterialIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceCleared: {
      displayName: 'ComplianceCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moistureContent: {
      displayName: 'MoistureContent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    polarityBrix: {
      displayName: 'PolarityBrix';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceOrigin: {
      displayName: 'SourceOrigin';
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
    weightTonnes: {
      displayName: 'WeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Registers a new cane or beet delivery batch into the intake record with initial quality metrics and compliance status.
   */
  export interface Params {
    readonly complianceCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly moistureContent: ActionParam.PrimitiveType<'double'>;

    readonly polarityBrix?: ActionParam.PrimitiveType<'double'> | null;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceOrigin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightTonnes: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new cane or beet delivery batch into the intake record with initial quality metrics and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRawMaterialIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRawMaterialIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new cane or beet delivery batch into the intake record with initial quality metrics and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"double">} moistureContent
 * @param {ActionParam.PrimitiveType<"double">} [polarityBrix]
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceOrigin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightTonnes
 */
export interface registerRawMaterialIntake extends ActionDefinition<registerRawMaterialIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRawMaterialIntake';
    description: 'Registers a new cane or beet delivery batch into the intake record with initial quality metrics and compliance status.';
    displayName: 'Register Raw Material Intake';
    modifiedEntities: {
      RawMaterialIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRawMaterialIntake.ParamsDefinition;
    rid: 'ri.action.register-raw-material-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-raw-material-intake';

    signatures: registerRawMaterialIntake.Signatures;
  };
  apiName: 'registerRawMaterialIntake';
  type: 'action';
  unsanitizedApiName: 'register-raw-material-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRawMaterialIntake: registerRawMaterialIntake = {
  apiName: 'registerRawMaterialIntake',
  type: 'action',
  unsanitizedApiName: 'register-raw-material-intake',
  osdkMetadata: $osdkMetadata,
};

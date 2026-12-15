import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ashContentPercent: {
      displayName: 'AshContentPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchReference: {
      displayName: 'BatchReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    colorIcumsa: {
      displayName: 'ColorIcumsa';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    polarizationBrix: {
      displayName: 'PolarizationBrix';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    so2ResiduePpm: {
      displayName: 'So2ResiduePpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Logs a quality inspection event with moisture, polarization, color, ash, SO2 residue, and granulation measurements against a product batch.
   */
  export interface Params {
    readonly ashContentPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchReference: ActionParam.PrimitiveType<'string'>;

    readonly colorIcumsa?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly polarizationBrix: ActionParam.PrimitiveType<'double'>;

    readonly so2ResiduePpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a quality inspection event with moisture, polarization, color, ash, SO2 residue, and granulation measurements against a product batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a quality inspection event with moisture, polarization, color, ash, SO2 residue, and granulation measurements against a product batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ashContentPercent]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} batchReference
 * @param {ActionParam.PrimitiveType<"integer">} [colorIcumsa]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"double">} polarizationBrix
 * @param {ActionParam.PrimitiveType<"double">} [so2ResiduePpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityInspection extends ActionDefinition<recordQualityInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityInspection';
    description: 'Logs a quality inspection event with moisture, polarization, color, ash, SO2 residue, and granulation measurements against a product batch.';
    displayName: 'Record Quality Inspection';
    modifiedEntities: {
      QualityInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityInspection.ParamsDefinition;
    rid: 'ri.action.record-quality-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-inspection';

    signatures: recordQualityInspection.Signatures;
  };
  apiName: 'recordQualityInspection';
  type: 'action';
  unsanitizedApiName: 'record-quality-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityInspection: recordQualityInspection = {
  apiName: 'recordQualityInspection',
  type: 'action',
  unsanitizedApiName: 'record-quality-inspection',
  osdkMetadata: $osdkMetadata,
};

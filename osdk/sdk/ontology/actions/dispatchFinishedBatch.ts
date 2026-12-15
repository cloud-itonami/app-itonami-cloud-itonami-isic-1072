import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    logisticsDispatched: {
      displayName: 'LogisticsDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productGrade: {
      displayName: 'ProductGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sulfiteLabelingRequired: {
      displayName: 'SulfiteLabelingRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    totalWeightTonnes: {
      displayName: 'TotalWeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    traceabilityChain: {
      displayName: 'TraceabilityChain';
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
   * Marks a finished product batch as dispatched for logistics, triggering sulfite labeling if required and recording the dispatch timestamp.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productGrade: ActionParam.PrimitiveType<'string'>;

    readonly sulfiteLabelingRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly totalWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly traceabilityChain?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a finished product batch as dispatched for logistics, triggering sulfite labeling if required and recording the dispatch timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a finished product batch as dispatched for logistics, triggering sulfite labeling if required and recording the dispatch timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [logisticsDispatched]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} productGrade
 * @param {ActionParam.PrimitiveType<"boolean">} sulfiteLabelingRequired
 * @param {ActionParam.PrimitiveType<"double">} totalWeightTonnes
 * @param {ActionParam.PrimitiveType<"string">} [traceabilityChain]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedBatch extends ActionDefinition<dispatchFinishedBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedBatch';
    description: 'Marks a finished product batch as dispatched for logistics, triggering sulfite labeling if required and recording the dispatch timestamp.';
    displayName: 'Dispatch Finished Batch';
    modifiedEntities: {
      FinishedProductBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedBatch.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-batch';

    signatures: dispatchFinishedBatch.Signatures;
  };
  apiName: 'dispatchFinishedBatch';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedBatch: dispatchFinishedBatch = {
  apiName: 'dispatchFinishedBatch',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-batch',
  osdkMetadata: $osdkMetadata,
};

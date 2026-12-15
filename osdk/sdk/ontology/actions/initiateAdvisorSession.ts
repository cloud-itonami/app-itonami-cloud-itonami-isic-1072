import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateAdvisorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governorEnforced: {
      displayName: 'GovernorEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelProfile: {
      displayName: 'ModelProfile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealed: {
      displayName: 'Sealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Creates a new sealed LLM advisor session for a manufacturing operation, bounded by governor enforcement constraints.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelProfile: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly sealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new sealed LLM advisor session for a manufacturing operation, bounded by governor enforcement constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateAdvisorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateAdvisorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new sealed LLM advisor session for a manufacturing operation, bounded by governor enforcement constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorEnforced]
 * @param {ActionParam.PrimitiveType<"string">} modelProfile
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"boolean">} [sealed]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateAdvisorSession extends ActionDefinition<initiateAdvisorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateAdvisorSession';
    description: 'Creates a new sealed LLM advisor session for a manufacturing operation, bounded by governor enforcement constraints.';
    displayName: 'Initiate Advisor Session';
    modifiedEntities: {
      AdvisorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateAdvisorSession.ParamsDefinition;
    rid: 'ri.action.initiate-advisor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-advisor-session';

    signatures: initiateAdvisorSession.Signatures;
  };
  apiName: 'initiateAdvisorSession';
  type: 'action';
  unsanitizedApiName: 'initiate-advisor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateAdvisorSession: initiateAdvisorSession = {
  apiName: 'initiateAdvisorSession',
  type: 'action',
  unsanitizedApiName: 'initiate-advisor-session',
  osdkMetadata: $osdkMetadata,
};

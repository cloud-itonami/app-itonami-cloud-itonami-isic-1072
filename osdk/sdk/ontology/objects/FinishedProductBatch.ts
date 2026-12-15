import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessPhase } from './ProcessPhase.js';
import type { QualityInspection } from './QualityInspection.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FinishedProductBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsDispatched'
    | 'phaseId'
    | 'productGrade'
    | 'sulfiteLabelingRequired'
    | 'totalWeightTonnes'
    | 'traceabilityChain'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspections: QualityInspection.ObjectSet;
    readonly phase: $SingleLinkAccessor<ProcessPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsDispatched'
     */
    readonly logisticsDispatched: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductGrade'
     */
    readonly productGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SulfiteLabelingRequired'
     */
    readonly sulfiteLabelingRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightTonnes'
     */
    readonly totalWeightTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TraceabilityChain'
     */
    readonly traceabilityChain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FinishedProductBatch, FinishedProductBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductBatch.Props = keyof FinishedProductBatch.Props,
  > = $Osdk.Instance<FinishedProductBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductBatch.Props = keyof FinishedProductBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinishedProductBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinishedProductBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinishedProductBatch.ObjectSet;
    props: FinishedProductBatch.Props;
    linksType: FinishedProductBatch.Links;
    strictProps: FinishedProductBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'FinishedProductBatch';
    description: 'A completed batch of refined sugar ready for labeling, packaging, and logistics dispatch, with full traceability from intake to inspection.';
    displayName: 'Finished Product Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      inspections: $ObjectMetadata.Link<QualityInspection, true>;
      phase: $ObjectMetadata.Link<ProcessPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsDispatched'
       */
      logisticsDispatched: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductGrade'
       */
      productGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SulfiteLabelingRequired'
       */
      sulfiteLabelingRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightTonnes'
       */
      totalWeightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TraceabilityChain'
       */
      traceabilityChain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FinishedProductBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinishedProductBatch = {
  type: 'object',
  apiName: 'FinishedProductBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinishedProductBatch',
  },
} satisfies FinishedProductBatch & { internalDoNotUseMetadata: { rid: string } } as FinishedProductBatch;

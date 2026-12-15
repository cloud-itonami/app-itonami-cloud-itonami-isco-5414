import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAccessEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessPointId: {
      displayName: 'AccessPointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessType: {
      displayName: 'AccessType';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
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
    verifiedByRobot: {
      displayName: 'VerifiedByRobot';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Appends a new access log entry to the perimeter monitoring system, capturing the event timestamp, access point, and type.
   */
  export interface Params {
    readonly accessPointId: ActionParam.PrimitiveType<'string'>;

    readonly accessType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedByRobot?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new access log entry to the perimeter monitoring system, capturing the event timestamp, access point, and type.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAccessEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAccessEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new access log entry to the perimeter monitoring system, capturing the event timestamp, access point, and type.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessPointId
 * @param {ActionParam.PrimitiveType<"string">} accessType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verifiedByRobot]
 */
export interface recordAccessEvent extends ActionDefinition<recordAccessEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAccessEvent';
    description: 'Appends a new access log entry to the perimeter monitoring system, capturing the event timestamp, access point, and type.';
    displayName: 'Record Access Event';
    modifiedEntities: {
      AccessLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAccessEvent.ParamsDefinition;
    rid: 'ri.action.record-access-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-access-event';

    signatures: recordAccessEvent.Signatures;
  };
  apiName: 'recordAccessEvent';
  type: 'action';
  unsanitizedApiName: 'record-access-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAccessEvent: recordAccessEvent = {
  apiName: 'recordAccessEvent',
  type: 'action',
  unsanitizedApiName: 'record-access-event',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivatePatrolRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    coverageZone: {
      displayName: 'CoverageZone';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPatrolAt: {
      displayName: 'LastPatrolAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotName: {
      displayName: 'RobotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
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
   * Sets the robot to non-operational status, halting autonomous patrol and access-log recording until reactivated.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'double'>;

    readonly coverageZone: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPatrolAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotName: ActionParam.PrimitiveType<'string'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the robot to non-operational status, halting autonomous patrol and access-log recording until reactivated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivatePatrolRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivatePatrolRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the robot to non-operational status, halting autonomous patrol and access-log recording until reactivated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"string">} coverageZone
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPatrolAt]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotName
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivatePatrolRobot extends ActionDefinition<deactivatePatrolRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivatePatrolRobot';
    description: 'Sets the robot to non-operational status, halting autonomous patrol and access-log recording until reactivated.';
    displayName: 'Deactivate Patrol Robot';
    modifiedEntities: {
      PatrolSupportRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivatePatrolRobot.ParamsDefinition;
    rid: 'ri.action.deactivate-patrol-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-patrol-robot';

    signatures: deactivatePatrolRobot.Signatures;
  };
  apiName: 'deactivatePatrolRobot';
  type: 'action';
  unsanitizedApiName: 'deactivate-patrol-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivatePatrolRobot: deactivatePatrolRobot = {
  apiName: 'deactivatePatrolRobot',
  type: 'action',
  unsanitizedApiName: 'deactivate-patrol-robot',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToHumanApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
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
    escalationCount: {
      displayName: 'EscalationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    hardInvariantViolation: {
      displayName: 'HardInvariantViolation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerId: {
      displayName: 'LedgerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provenanceTag: {
      displayName: 'ProvenanceTag';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Interrupts the actor state-graph at the :request-approval state, pausing automated processing and requiring human-in-the-loop intervention before proceeding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardInvariantViolation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly provenanceTag?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Interrupts the actor state-graph at the :request-approval state, pausing automated processing and requiring human-in-the-loop intervention before proceeding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToHumanApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToHumanApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Interrupts the actor state-graph at the :request-approval state, pausing automated processing and requiring human-in-the-loop intervention before proceeding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} escalationCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardInvariantViolation]
 * @param {ActionParam.PrimitiveType<"string">} [ledgerId]
 * @param {ActionParam.PrimitiveType<"string">} [provenanceTag]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateToHumanApproval extends ActionDefinition<escalateToHumanApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToHumanApproval';
    description: 'Interrupts the actor state-graph at the :request-approval state, pausing automated processing and requiring human-in-the-loop intervention before proceeding.';
    displayName: 'Escalate to Human Approval';
    modifiedEntities: {
      SecurityActorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToHumanApproval.ParamsDefinition;
    rid: 'ri.action.escalate-to-human-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-human-approval';

    signatures: escalateToHumanApproval.Signatures;
  };
  apiName: 'escalateToHumanApproval';
  type: 'action';
  unsanitizedApiName: 'escalate-to-human-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToHumanApproval: escalateToHumanApproval = {
  apiName: 'escalateToHumanApproval',
  type: 'action',
  unsanitizedApiName: 'escalate-to-human-approval',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionType: {
      displayName: 'DecisionType';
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
    governorSignature: {
      displayName: 'GovernorSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutable: {
      displayName: 'Immutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerId: {
      displayName: 'LedgerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    relatedSessionId: {
      displayName: 'RelatedSessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Appends a new immutable record to the audit ledger after the governor has approved the decision, ensuring full traceability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorSignature: ActionParam.PrimitiveType<'string'>;

    readonly immutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly relatedSessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new immutable record to the audit ledger after the governor has approved the decision, ensuring full traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new immutable record to the audit ledger after the governor has approved the decision, ensuring full traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorSignature
 * @param {ActionParam.PrimitiveType<"boolean">} [immutable]
 * @param {ActionParam.PrimitiveType<"string">} ledgerId
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} [relatedSessionId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitAuditLedgerEntry extends ActionDefinition<commitAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitAuditLedgerEntry';
    description: 'Appends a new immutable record to the audit ledger after the governor has approved the decision, ensuring full traceability.';
    displayName: 'Commit Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commitAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.commit-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-audit-ledger-entry';

    signatures: commitAuditLedgerEntry.Signatures;
  };
  apiName: 'commitAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'commit-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitAuditLedgerEntry: commitAuditLedgerEntry = {
  apiName: 'commitAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'commit-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};

import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5414 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatrolRoute = defineObject({
  apiName: "PatrolRoute",
  displayName: "Patrol Route",
  pluralDisplayName: "Patrol Routes",
  description: "A defined perimeter patrol path assigned to the security guard practice for routine coverage.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    perimeterZone: str(),
    estimatedDurationMinutes: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccessLogEntry = defineObject({
  apiName: "AccessLogEntry",
  displayName: "Access Log Entry",
  pluralDisplayName: "Access Log Entrys",
  description: "A single record of an access event captured by the access-log system during perimeter monitoring.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    accessPointId: str(),
    eventTimestamp: ts(),
    accessType: str(),
    verifiedByRobot: bool(),
    governorApproved: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityActorSession = defineObject({
  apiName: "SecurityActorSession",
  displayName: "Security Actor Session",
  pluralDisplayName: "Security Actor Sessions",
  description: "A runtime session of the SecurityGuardActor state-graph that processes patrol and access events through the intake-advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    currentState: str(),
    startedAt: ts(),
    escalationCount: int(),
    hardInvariantViolation: bool(),
    provenanceTag: str(),
    ledgerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatrolSupportRobot = defineObject({
  apiName: "PatrolSupportRobot",
  displayName: "Patrol Support Robot",
  pluralDisplayName: "Patrol Support Robots",
  description: "An autonomous robotics unit that assists perimeter patrol and access-log recording under governor oversight.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotName: str(),
    coverageZone: str(),
    batteryLevelPercent: dbl(),
    isOperational: bool(),
    lastPatrolAt: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable record in the audit ledger capturing a governed decision or access event for compliance and traceability.",
  primaryKeyPropertyApiName: "ledgerId",
  titlePropertyApiName: "ledgerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerId: str(),
    recordedAt: ts(),
    decisionType: str(),
    governorSignature: str(),
    immutable: bool(),
    relatedSessionId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPatrolRouteCoversRobot = defineLink({
  apiName: "patrolRouteCoversRobot",
  one: {
    object: objPatrolRoute,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatrolSupportRobot,
    metadata: {
      apiName: "coveredRoutes",
      displayName: "coveredRoutes",
      pluralDisplayName: "coveredRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkAccessEntryBelongsToRoute = defineLink({
  apiName: "accessEntryBelongsToRoute",
  one: {
    object: objAccessLogEntry,
    metadata: {
      apiName: "loggedEntries",
      displayName: "loggedEntries",
      pluralDisplayName: "loggedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatrolRoute,
    metadata: {
      apiName: "originRoute",
      displayName: "originRoute",
      pluralDisplayName: "originRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkActorSessionProducedLedger = defineLink({
  apiName: "actorSessionProducedLedger",
  one: {
    object: objSecurityActorSession,
    metadata: {
      apiName: "ledgerRecords",
      displayName: "ledgerRecords",
      pluralDisplayName: "ledgerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRobotVerifiedAccessEntry = defineLink({
  apiName: "robotVerifiedAccessEntry",
  one: {
    object: objPatrolSupportRobot,
    metadata: {
      apiName: "verifiedEntries",
      displayName: "verifiedEntries",
      pluralDisplayName: "verifiedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessLogEntry,
    metadata: {
      apiName: "verifyingRobot",
      displayName: "verifyingRobot",
      pluralDisplayName: "verifyingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkLedgerRecordReferencesSession = defineLink({
  apiName: "ledgerRecordReferencesSession",
  one: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "referencingSessions",
      displayName: "referencingSessions",
      pluralDisplayName: "referencingSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityActorSession,
    metadata: {
      apiName: "sourceLedgerRecords",
      displayName: "sourceLedgerRecords",
      pluralDisplayName: "sourceLedgerRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerId",
});

export const actionInitiatePatrolCircuit = defineCreateObjectAction({
  objectType: objPatrolRoute,
  apiName: "initiate-patrol-circuit",
  displayName: "Initiate Patrol Circuit",
  description: "Triggers the SecurityGuardActor to begin a new patrol cycle along the specified route, transitioning the actor state-graph from :intake to :advise.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    perimeterZone: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAccessEvent = defineCreateObjectAction({
  objectType: objAccessLogEntry,
  apiName: "record-access-event",
  displayName: "Record Access Event",
  description: "Appends a new access log entry to the perimeter monitoring system, capturing the event timestamp, access point, and type.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    accessPointId: reqStr(),
    eventTimestamp: reqTs(),
    accessType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToHumanApproval = defineCreateObjectAction({
  objectType: objSecurityActorSession,
  apiName: "escalate-to-human-approval",
  displayName: "Escalate to Human Approval",
  description: "Interrupts the actor state-graph at the :request-approval state, pausing automated processing and requiring human-in-the-loop intervention before proceeding.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    escalationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "commit-audit-ledger-entry",
  displayName: "Commit Audit Ledger Entry",
  description: "Appends a new immutable record to the audit ledger after the governor has approved the decision, ensuring full traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerId: reqStr(),
    recordedAt: reqTs(),
    decisionType: reqStr(),
    governorSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePatrolRobot = defineCreateObjectAction({
  objectType: objPatrolSupportRobot,
  apiName: "deactivate-patrol-robot",
  displayName: "Deactivate Patrol Robot",
  description: "Sets the robot to non-operational status, halting autonomous patrol and access-log recording until reactivated.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotName: reqStr(),
    coverageZone: reqStr(),
    batteryLevelPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5414" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-541-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.securityguardpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5414" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Security Guard Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 5414 security guard practice where a patrol-support robot and access-log system operate under a governor-gated actor to maintain perimeter patrol and access records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/security-guard-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatrolRoute": "routeId",
  "AccessLogEntry": "entryId",
  "SecurityActorSession": "sessionId",
  "PatrolSupportRobot": "robotId",
  "AuditLedgerRecord": "ledgerId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-patrol-circuit": {
    "objectType": "PatrolRoute",
    "primaryKey": "routeId"
  },
  "record-access-event": {
    "objectType": "AccessLogEntry",
    "primaryKey": "entryId"
  },
  "escalate-to-human-approval": {
    "objectType": "SecurityActorSession",
    "primaryKey": "sessionId"
  },
  "commit-audit-ledger-entry": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerId"
  },
  "deactivate-patrol-robot": {
    "objectType": "PatrolSupportRobot",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8181 under ADR-2608130100 and ADR-0093.",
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

export const objPlantCrewRecord = defineObject({
  apiName: "PlantCrewRecord",
  displayName: "Plant Crew Record",
  pluralDisplayName: "Plant Crew Records",
  description: "A registered crew of glass and ceramics plant operators with assigned roles, certifications, and shift assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    shiftCode: str(),
    headcount: int(),
    certificationLevel: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionTask = defineObject({
  apiName: "ProductionTask",
  displayName: "Production Task",
  pluralDisplayName: "Production Tasks",
  description: "A discrete manufacturing task within the glass or ceramics production line, including furnace operations, forming, glazing, and kiln firing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskName: str(),
    processStage: str(),
    estimatedDurationMinutes: int(),
    priority: int(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A raw material or component order tracked through the plant's supply chain for glass batch, clay, glaze, and kiln fuel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantityKg: dbl(),
    supplierName: str(),
    expectedDeliveryDate: ts(),
    isReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governance decision record produced by the GlassCeramicsPlantCoordGovernor, gating actor actions through approval or escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    governorVersion: str(),
    confidenceScore: dbl(),
    requiresHumanReview: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions in the plant coordination actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    actorId: str(),
    payloadHash: str(),
    isVerified: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKilnEquipment = defineObject({
  apiName: "KilnEquipment",
  displayName: "Kiln Equipment",
  pluralDisplayName: "Kiln Equipments",
  description: "A kiln or furnace unit in the glass and ceramics plant, tracked for temperature, maintenance, and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    currentTemperatureCelsius: dbl(),
    maxTemperatureCelsius: dbl(),
    isOperational: bool(),
    lastMaintenanceDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objPlantCrewRecord,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionTask,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresEquipment = defineLink({
  apiName: "taskRequiresEquipment",
  one: {
    object: objProductionTask,
    metadata: {
      apiName: "requiredEquipment",
      displayName: "requiredEquipment",
      pluralDisplayName: "requiredEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKilnEquipment,
    metadata: {
      apiName: "supportingTasks",
      displayName: "supportingTasks",
      pluralDisplayName: "supportingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderFeedsTask = defineLink({
  apiName: "supplyOrderFeedsTask",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "feedsTasks",
      displayName: "feedsTasks",
      pluralDisplayName: "feedsTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionTask,
    metadata: {
      apiName: "sourceOrders",
      displayName: "sourceOrders",
      pluralDisplayName: "sourceOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGatesTask = defineLink({
  apiName: "governorDecisionGatesTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionTask,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsDecision = defineLink({
  apiName: "auditEntryRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordsDecisions",
      displayName: "recordsDecisions",
      pluralDisplayName: "recordsDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objPlantCrewRecord,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a plant crew to a production task, validating certification level and shift availability before committing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    shiftCode: reqStr(),
    headcount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalates a governor decision requiring human-in-the-loop review, transitioning the decision to pending-human-review state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    governorVersion: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSupplyReceipt = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "record-supply-receipt",
  displayName: "Record Supply Receipt",
  description: "Marks a supply order as received, updating inventory and unblocking dependent production tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantityKg: reqDbl(),
    supplierName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEquipmentMaintenance = defineCreateObjectAction({
  objectType: objKilnEquipment,
  apiName: "flag-equipment-maintenance",
  displayName: "Flag Equipment for Maintenance",
  description: "Flags a kiln or furnace for maintenance, setting isOperational to false and scheduling a maintenance window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    currentTemperatureCelsius: reqDbl(),
    maxTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the audit ledger, capturing a pipeline stage transition with payload hash verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

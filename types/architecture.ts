export type ComponentType =
  | "client"
  | "load_balancer"
  | "api_server"
  | "cdn"
  | "redis"
  | "postgres"
  | "mongodb"
  | "queue"
  | "worker"
  // DevOps & Platform Engineering components
  | "git_repo"
  | "ci_runner"
  | "container_registry"
  | "secret_vault"
  | "k8s_cluster"
  | "gitops_operator"
  | "iac_engine"
  | "observability"
  | "chaos_monkey"
  | "read_replica";

export interface ArchNode {
  id: string;
  type: ComponentType;
  label: string;
  position: { x: number; y: number };
}

export interface ArchEdge {
  id: string;
  source: string;
  target: string;
}

export interface Architecture {
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface Requirements {
  id: string;
  name: string;
  trafficRps: number;
  users?: number;
  maxLatencyMs: number;
  minAvailability: number;
  readHeavy?: boolean;
  hasExpensiveWrites?: boolean;
  staticAssets?: boolean;
  // DevOps, Cloud & Platform specific requirements
  maxDeploymentMinutes?: number;
  zeroDowntimeRequired?: boolean;
  requiresSecretScanning?: boolean;
  requiresGitOpsSync?: boolean;
  requiresIaC?: boolean;
  requiresObservability?: boolean;
  chaosToleranceRequired?: boolean;
  maxMonthlyBudget?: number;
}

export type Severity = "info" | "warning" | "critical";

export interface Bottleneck {
  nodeId: string;
  message: string;
  severity: Severity;
  explanation: string;
}

export interface Warning {
  message: string;
  severity: Severity;
}

export interface ScoreBreakdown {
  scalability: number;
  reliability: number;
  performance: number;
  cost: number;
  simplicity: number;
}

export interface ScoreDeduction {
  label: string;
  points: number;
}

export interface SimulationMetrics {
  latencyMs: number;
  throughputRps: number;
  availabilityPct: number;
  databaseLoadPct: number;
  estimatedMonthlyCost: number;
  complexity: "Low" | "Medium" | "High";
  // DevOps & Platform telemetry
  deploymentDurationMinutes?: number;
  deploymentFailureRiskPct?: number;
  blastRadiusPct?: number;
  secretsSecure?: boolean;
  gitopsSynced?: boolean;
  iacManaged?: boolean;
  observabilityCoveragePct?: number;
  chaosSurvivalScore?: number;
}

export interface SimulationResult {
  metrics: SimulationMetrics;
  bottlenecks: Bottleneck[];
  warnings: Warning[];
  score: number;
  breakdown: ScoreBreakdown;
  deductions: ScoreDeduction[];
  commendations: string[];
  meetsRequirements: boolean;
}

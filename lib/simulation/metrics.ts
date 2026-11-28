import { COMPONENTS } from "@/data/components";
import type { Architecture, Requirements, SimulationMetrics } from "@/types/architecture";

export interface DerivedGraph {
  numApiServers: number;
  numLoadBalancers: number;
  numDbNodes: number;
  numCdn: number;
  numRedis: number;
  numQueue: number;
  numWorker: number;
  // DevOps components
  numGitRepos: number;
  numCiRunners: number;
  numContainerRegistries: number;
  numSecretVaults: number;
  numK8sClusters: number;
  numGitOpsOperators: number;
  numIaCEngines: number;
  numObservability: number;
  numChaosMonkeys: number;
  numReadReplicas: number;
  hasLoadBalancer: boolean;
  hasCdn: boolean;
  hasRedis: boolean;
  hasReplication: boolean;
  hasQueueWithWorker: boolean;
  hasCiCdPipeline: boolean;
  hasGitOps: boolean;
  hasSecretManagement: boolean;
  hasObservability: boolean;
  hasChaosTesting: boolean;
  hasK8s: boolean;
  apiConnectedToDb: boolean;
  totalCost: number;
}

export function deriveGraph(architecture: Architecture): DerivedGraph {
  const { nodes, edges } = architecture;
  const byType = (t: string) => nodes.filter((n) => n.type === t);

  const numApiServers = byType("api_server").length;
  const numLoadBalancers = byType("load_balancer").length;
  const numCdn = byType("cdn").length;
  const numRedis = byType("redis").length;
  const numQueue = byType("queue").length;
  const numWorker = byType("worker").length;
  const numGitRepos = byType("git_repo").length;
  const numCiRunners = byType("ci_runner").length;
  const numContainerRegistries = byType("container_registry").length;
  const numSecretVaults = byType("secret_vault").length;
  const numK8sClusters = byType("k8s_cluster").length;
  const numGitOpsOperators = byType("gitops_operator").length;
  const numIaCEngines = byType("iac_engine").length;
  const numObservability = byType("observability").length;
  const numChaosMonkeys = byType("chaos_monkey").length;
  const numReadReplicas = byType("read_replica").length;
  const dbNodes = [...byType("postgres"), ...byType("mongodb"), ...byType("read_replica")];
  const numDbNodes = dbNodes.length;

  const outgoing = new Map<string, string[]>();
  edges.forEach((e) => {
    if (!outgoing.has(e.source)) outgoing.set(e.source, []);
    outgoing.get(e.source)!.push(e.target);
  });

  const apiIds = new Set(byType("api_server").map((n) => n.id));
  const dbIds = new Set(dbNodes.map((n) => n.id));
  const redisIds = new Set(byType("redis").map((n) => n.id));
  const queueIds = new Set(byType("queue").map((n) => n.id));
  const workerIds = new Set(byType("worker").map((n) => n.id));

  let apiConnectedToDb = false;
  for (const [source, targets] of outgoing.entries()) {
    if (!apiIds.has(source)) continue;
    for (const t of targets) {
      if (dbIds.has(t) || redisIds.has(t) || queueIds.has(t)) apiConnectedToDb = true;
    }
  }
  // also count redis -> db as satisfying the path
  for (const [source, targets] of outgoing.entries()) {
    if (!redisIds.has(source)) continue;
    for (const t of targets) if (dbIds.has(t)) apiConnectedToDb = apiConnectedToDb || true;
  }

  const hasQueueWithWorker =
    numQueue > 0 &&
    numWorker > 0 &&
    edges.some((e) => queueIds.has(e.source) && workerIds.has(e.target));

  const hasCiCdPipeline =
    numGitRepos > 0 &&
    numCiRunners > 0 &&
    edges.some((e) => {
      const src = nodes.find((n) => n.id === e.source);
      const tgt = nodes.find((n) => n.id === e.target);
      return src?.type === "git_repo" && tgt?.type === "ci_runner";
    });

  const hasGitOps =
    numGitOpsOperators > 0 &&
    edges.some((e) => {
      const src = nodes.find((n) => n.id === e.source);
      const tgt = nodes.find((n) => n.id === e.target);
      return src?.type === "git_repo" && tgt?.type === "gitops_operator";
    });

  const totalCost = nodes.reduce((sum, n) => {
    const spec = COMPONENTS[n.type];
    return sum + (spec ? spec.baseCostPerMonth : 0);
  }, 0);

  return {
    numApiServers,
    numLoadBalancers,
    numDbNodes,
    numCdn,
    numRedis,
    numQueue,
    numWorker,
    numGitRepos,
    numCiRunners,
    numContainerRegistries,
    numSecretVaults,
    numK8sClusters,
    numGitOpsOperators,
    numIaCEngines,
    numObservability,
    numChaosMonkeys,
    numReadReplicas,
    hasLoadBalancer: numLoadBalancers > 0,
    hasCdn: numCdn > 0,
    hasRedis: numRedis > 0,
    hasReplication: numDbNodes > 1,
    hasQueueWithWorker,
    hasCiCdPipeline,
    hasGitOps,
    hasSecretManagement: numSecretVaults > 0,
    hasObservability: numObservability > 0,
    hasChaosTesting: numChaosMonkeys > 0,
    hasK8s: numK8sClusters > 0,
    apiConnectedToDb,
    totalCost,
  };
}

const CDN_OFFLOAD_RATIO = 0.35;
const CACHE_HIT_RATIO = 0.7;
const QUEUE_LATENCY_RELIEF_MS = 25;
const CONGESTION_LATENCY_MULTIPLIER = 4;

export function calculateMetrics(architecture: Architecture, requirements: Requirements, graph: DerivedGraph): SimulationMetrics {
  const traffic = requirements.trafficRps;

  // 1. Traffic reaching origin (API layer) after CDN offload for static assets
  const trafficToApi = graph.hasCdn ? traffic * (1 - CDN_OFFLOAD_RATIO) : traffic;

  // 2. Effective API capacity: without a load balancer, extra servers don't help
  // Kubernetes clusters also provide orchestrated pod scaling capacity
  const apiUnitCapacity = COMPONENTS.api_server.capacityRps;
  const k8sCapacity = graph.numK8sClusters * 25000;
  const effectiveApiCapacity =
    graph.numApiServers === 0 && graph.numK8sClusters === 0
      ? 0
      : graph.hasLoadBalancer || graph.hasK8s
        ? graph.numApiServers * apiUnitCapacity + k8sCapacity
        : apiUnitCapacity;

  // 3. Traffic that survives the cache in front of the database
  const trafficToDb = graph.hasRedis ? trafficToApi * (1 - CACHE_HIT_RATIO) : trafficToApi;

  // 4. Database capacity (replicas add read capacity)
  const dbUnitCapacity = 2000;
  const dbCapacity = graph.numDbNodes === 0 ? 0 : graph.numDbNodes * dbUnitCapacity + graph.numReadReplicas * 4000;

  const databaseLoadPct = dbCapacity === 0 ? 100 : Math.min(200, (trafficToDb / dbCapacity) * 100);

  // 5. Latency: sum of hop latencies + congestion penalty for whichever tier is over capacity
  let latencyMs = COMPONENTS.client.baseLatencyMs;
  if (graph.hasCdn) latencyMs += COMPONENTS.cdn.baseLatencyMs;
  if (graph.hasLoadBalancer) latencyMs += COMPONENTS.load_balancer.baseLatencyMs;
  latencyMs += graph.numApiServers > 0 || graph.hasK8s ? COMPONENTS.api_server.baseLatencyMs : 40; // penalty: no API tier
  if (graph.hasRedis) latencyMs += COMPONENTS.redis.baseLatencyMs;
  latencyMs += graph.numDbNodes > 0 ? COMPONENTS.postgres.baseLatencyMs : 60; // penalty: no DB

  const apiLoadPct = effectiveApiCapacity === 0 ? 200 : (trafficToApi / effectiveApiCapacity) * 100;
  if (apiLoadPct > 80) latencyMs += (apiLoadPct - 80) * CONGESTION_LATENCY_MULTIPLIER * 0.4;
  if (databaseLoadPct > 80) latencyMs += (databaseLoadPct - 80) * CONGESTION_LATENCY_MULTIPLIER;

  if (graph.hasQueueWithWorker) latencyMs = Math.max(5, latencyMs - QUEUE_LATENCY_RELIEF_MS);

  // 6. Throughput: bounded by the tightest tier
  const throughputRps = Math.max(
    0,
    Math.min(traffic, effectiveApiCapacity || 0, dbCapacity > 0 ? dbCapacity / (1 - (graph.hasRedis ? CACHE_HIT_RATIO : 0)) : traffic * 0.05),
  );

  // 7. Availability: start near five nines, dock points for single points of failure
  let availabilityPct = 99.99;
  const spofCount =
    (graph.numApiServers === 1 && !graph.hasK8s ? 1 : 0) +
    (graph.numDbNodes === 1 ? 1 : 0) +
    (graph.hasLoadBalancer && graph.numLoadBalancers === 1 && graph.numApiServers > 1 ? 0.5 : 0);
  availabilityPct -= spofCount * 1.4;
  if (databaseLoadPct > 100) availabilityPct -= 3;
  if (apiLoadPct > 100) availabilityPct -= 3;
  if (graph.hasK8s) availabilityPct = Math.min(99.99, availabilityPct + 0.5);
  availabilityPct = Math.max(90, availabilityPct);

  // 8. Complexity
  const nodeCount = architecture.nodes.filter((n) => n.type !== "client").length;
  const complexity: SimulationMetrics["complexity"] = nodeCount <= 3 ? "Low" : nodeCount <= 6 ? "Medium" : "High";

  // 9. DevOps & Platform Telemetry
  let deploymentDurationMinutes = 60; // manual SSH baseline
  if (graph.hasCiCdPipeline) deploymentDurationMinutes = 8;
  if (graph.numContainerRegistries > 0 && graph.hasCiCdPipeline) deploymentDurationMinutes = 5;
  if (graph.hasGitOps) deploymentDurationMinutes = 2;

  let deploymentFailureRiskPct = 42;
  if (graph.hasCiCdPipeline) deploymentFailureRiskPct -= 25;
  if (graph.numContainerRegistries > 0) deploymentFailureRiskPct -= 8;
  if (graph.hasSecretManagement) deploymentFailureRiskPct -= 5;
  if (graph.hasGitOps) deploymentFailureRiskPct -= 3;
  deploymentFailureRiskPct = Math.max(1, deploymentFailureRiskPct);

  let blastRadiusPct = 100;
  if (graph.hasLoadBalancer && graph.numApiServers > 1) blastRadiusPct = 40;
  if (graph.hasK8s) blastRadiusPct = 15;
  if (graph.hasK8s && graph.hasGitOps) blastRadiusPct = 5;

  const observabilityCoveragePct = graph.hasObservability ? 96 : 18;

  let chaosSurvivalScore = 30;
  if (graph.hasK8s) chaosSurvivalScore += 30;
  if (graph.hasReplication) chaosSurvivalScore += 20;
  if (graph.hasLoadBalancer) chaosSurvivalScore += 10;
  if (graph.hasObservability) chaosSurvivalScore += 10;
  chaosSurvivalScore = Math.min(100, chaosSurvivalScore);

  return {
    latencyMs: Math.round(latencyMs),
    throughputRps: Math.round(throughputRps),
    availabilityPct: Math.round(availabilityPct * 100) / 100,
    databaseLoadPct: Math.round(Math.min(100, databaseLoadPct)),
    estimatedMonthlyCost: graph.totalCost,
    complexity,
    deploymentDurationMinutes,
    deploymentFailureRiskPct,
    blastRadiusPct,
    secretsSecure: graph.hasSecretManagement,
    gitopsSynced: graph.hasGitOps,
    iacManaged: graph.numIaCEngines > 0,
    observabilityCoveragePct,
    chaosSurvivalScore,
  };
}

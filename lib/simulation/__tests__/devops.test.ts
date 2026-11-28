import { describe, it, expect } from "vitest";
import { runSimulation } from "../engine";
import type { Architecture, Requirements } from "@/types/architecture";

describe("DevOps & Platform Engineering simulation", () => {
  it("rewards automated CI/CD pipeline with faster deployment times", () => {
    const manualArch: Architecture = {
      nodes: [
        { id: "c1", type: "client", label: "Users", position: { x: 0, y: 0 } },
        { id: "a1", type: "api_server", label: "API", position: { x: 100, y: 0 } },
        { id: "db1", type: "postgres", label: "DB", position: { x: 200, y: 0 } },
      ],
      edges: [
        { id: "e1", source: "c1", target: "a1" },
        { id: "e2", source: "a1", target: "db1" },
      ],
    };

    const cicdArch: Architecture = {
      nodes: [
        ...manualArch.nodes,
        { id: "g1", type: "git_repo", label: "Git", position: { x: 0, y: 100 } },
        { id: "ci1", type: "ci_runner", label: "CI Runner", position: { x: 100, y: 100 } },
        { id: "v1", type: "secret_vault", label: "Vault", position: { x: 200, y: 100 } },
      ],
      edges: [
        ...manualArch.edges,
        { id: "e3", source: "g1", target: "ci1" },
        { id: "e4", source: "ci1", target: "a1" },
        { id: "e5", source: "v1", target: "a1" },
      ],
    };

    const reqs: Requirements = {
      id: "cicd-test",
      name: "CI/CD Test",
      trafficRps: 400,
      maxLatencyMs: 120,
      minAvailability: 97,
      maxDeploymentMinutes: 15,
      requiresSecretScanning: true,
    };

    const manualRes = runSimulation(manualArch, reqs);
    const cicdRes = runSimulation(cicdArch, reqs);

    expect(manualRes.result?.meetsRequirements).toBe(false);
    expect(cicdRes.result?.meetsRequirements).toBe(true);
    expect(cicdRes.result?.metrics.deploymentDurationMinutes).toBeLessThan(15);
    expect(cicdRes.result?.metrics.secretsSecure).toBe(true);
  });

  it("validates Kubernetes + GitOps + Observability + Read Replica resilience", () => {
    const k8sArch: Architecture = {
      nodes: [
        { id: "c1", type: "client", label: "Traffic", position: { x: 0, y: 0 } },
        { id: "lb1", type: "load_balancer", label: "ALB", position: { x: 100, y: 0 } },
        { id: "k1", type: "k8s_cluster", label: "K8s", position: { x: 200, y: 0 } },
        { id: "r1", type: "redis", label: "Redis", position: { x: 300, y: 0 } },
        { id: "db1", type: "postgres", label: "Primary DB", position: { x: 400, y: 0 } },
        { id: "rr1", type: "read_replica", label: "Replica", position: { x: 400, y: 100 } },
        { id: "g1", type: "git_repo", label: "Git", position: { x: 100, y: 100 } },
        { id: "go1", type: "gitops_operator", label: "ArgoCD", position: { x: 200, y: 100 } },
        { id: "o1", type: "observability", label: "Prom", position: { x: 300, y: 100 } },
      ],
      edges: [
        { id: "e1", source: "c1", target: "lb1" },
        { id: "e2", source: "lb1", target: "k1" },
        { id: "e3", source: "k1", target: "r1" },
        { id: "e4", source: "r1", target: "db1" },
        { id: "e5", source: "k1", target: "rr1" },
        { id: "e6", source: "g1", target: "go1" },
        { id: "e7", source: "go1", target: "k1" },
        { id: "e8", source: "k1", target: "o1" },
      ],
    };

    const reqs: Requirements = {
      id: "chaos-test",
      name: "Chaos Test",
      trafficRps: 15000,
      maxLatencyMs: 90,
      minAvailability: 99.5,
      requiresGitOpsSync: true,
      requiresObservability: true,
      chaosToleranceRequired: true,
    };

    const res = runSimulation(k8sArch, reqs);
    expect(res.validation.valid).toBe(true);
    expect(res.result?.meetsRequirements).toBe(true);
    expect(res.result?.metrics.gitopsSynced).toBe(true);
    expect(res.result?.metrics.chaosSurvivalScore).toBeGreaterThanOrEqual(70);
  });
});

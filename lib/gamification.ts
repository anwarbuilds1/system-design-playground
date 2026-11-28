export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number | null;
}

const LEVELS: { level: number; title: string; minXp: number }[] = [
  { level: 1, title: "Junior On-Call Firefighter", minXp: 0 },
  { level: 2, title: "CI/CD Pipeline Builder", minXp: 300 },
  { level: 3, title: "Kubernetes Cluster Captain", minXp: 700 },
  { level: 4, title: "Principal Platform Architect", minXp: 1200 },
  { level: 5, title: "Legendary SRE Master", minXp: 2000 },
];

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVELS[0];
  for (const l of LEVELS) {
    if (xp >= l.minXp) current = l;
  }
  const idx = LEVELS.findIndex((l) => l.level === current.level);
  const next = LEVELS[idx + 1];
  return {
    level: current.level,
    title: current.title,
    minXp: current.minXp,
    nextLevelXp: next ? next.minXp : 2000,
  };
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
}

export const BADGES: BadgeDef[] = [
  { id: "first-architecture", name: "First Responder", description: "Resolved your first production incident." },
  { id: "first-simulation", name: "Chaos Tested", description: "Ran your first DevOps topology simulation." },
  { id: "cache-master", name: "Cache Master", description: "Used Redis to cut database load below 50%." },
  { id: "scaling-beginner", name: "Zero-Downtime Hero", description: "Scaled an API with a load balancer or Kubernetes." },
  { id: "zero-bottlenecks", name: "Five Nines Guardian", description: "Ran a simulation with zero bottlenecks detected." },
  { id: "architecture-optimizer", name: "Platform Architect", description: "Scored 90+ on a mission or challenge." },
  { id: "gitops-purist", name: "GitOps Purist", description: "Synced cluster state cleanly via GitOps Operator." },
  { id: "secret-guardian", name: "Secret Guardian", description: "Secured credentials with a Secret Vault / KMS." },
];

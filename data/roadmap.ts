export interface RoadmapNode {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  xpReward: number;
  lessonId?: string; // links to /learn/[lessonId]
  isBoss?: boolean;
}

export interface RoadmapZone {
  id: number;
  label: string;
  color: string;
  nodes: RoadmapNode[];
}

export const ROADMAP_ZONES: RoadmapZone[] = [
  {
    id: 1,
    label: "1. Origins & Physical Internet",
    color: "#e4e4e7",
    nodes: [
      {
        id: "signals-history",
        index: 1,
        title: "Signals, Bits & History",
        subtitle: "1844 Telegraph → Binary → Pixels",
        xpReward: 150,
        lessonId: "training/phase1a-signals-history",
      },
      {
        id: "global-internet",
        index: 2,
        title: "Ocean Cables & ISPs",
        subtitle: "Who owns the Internet & PAN/LAN/MAN/WAN",
        xpReward: 150,
        lessonId: "training/phase1b-global-internet",
      },
    ],
  },
  {
    id: 2,
    label: "2. OSI, TCP/IP & Encryption",
    color: "#e4e4e7",
    nodes: [
      {
        id: "osi-tcpip",
        index: 3,
        title: "OSI 7 Layers & TCP/IP",
        subtitle: "Encapsulation & layer debugging",
        xpReward: 200,
        lessonId: "training/phase1c-osi-tcpip",
      },
      {
        id: "tcp-udp-tls",
        index: 4,
        title: "TCP/UDP, Ports & TLS",
        subtitle: "Handshakes, doors & HTTPS security",
        xpReward: 200,
        lessonId: "training/phase1d-tcp-udp-tls",
      },
    ],
  },
  {
    id: 3,
    label: "3. DevOps Genesis & Linux",
    color: "#e4e4e7",
    nodes: [
      {
        id: "why-devops",
        index: 5,
        title: "Why DevOps & Cloud Exist",
        subtitle: "2010 Wall of Confusion & SRE role",
        xpReward: 150,
        lessonId: "training/phase2-why-devops",
      },
      {
        id: "linux-sim",
        index: 6,
        title: "Linux & Shell Simulator",
        subtitle: "Logs, chmod, systemctl & ports",
        xpReward: 250,
        lessonId: "training/phase2-linux-sim",
      },
    ],
  },
  {
    id: 4,
    label: "4. Git, CI/CD & Containers",
    color: "#e4e4e7",
    nodes: [
      {
        id: "git-cicd",
        index: 7,
        title: "Git, GitHub & CI/CD",
        subtitle: "Branches, PRs & automated tests",
        xpReward: 200,
        lessonId: "training/phase3-git-cicd",
      },
      {
        id: "docker-containers",
        index: 8,
        title: "Containers & Docker",
        subtitle: "Images, layers & multi-stage builds",
        xpReward: 220,
        lessonId: "training/phase4-docker",
      },
    ],
  },
  {
    id: 5,
    label: "5. Cloud Architecture & Scale",
    color: "#e4e4e7",
    nodes: [
      {
        id: "web-basics",
        index: 9,
        title: "Client → Server → DB",
        subtitle: "Basic cloud request path",
        xpReward: 100,
        lessonId: "client-server-db",
      },
      {
        id: "load-balancing",
        index: 10,
        title: "Load Balancing",
        subtitle: "Horizontal scaling & health checks",
        xpReward: 120,
        lessonId: "load-balancing",
      },
      {
        id: "caching",
        index: 11,
        title: "Caching (Redis)",
        subtitle: "Protect databases under high reads",
        xpReward: 150,
        lessonId: "caching",
      },
      {
        id: "queues",
        index: 12,
        title: "Async Queues & Workers",
        subtitle: "Decouple slow background jobs",
        xpReward: 150,
        lessonId: "queues",
      },
    ],
  },
  {
    id: 6,
    label: "6. Kubernetes & Platform Eng.",
    color: "#e4e4e7",
    nodes: [
      {
        id: "k8s-orchestration",
        index: 13,
        title: "Kubernetes Orchestration",
        subtitle: "Pods, HPA & self-healing",
        xpReward: 250,
      },
      {
        id: "iac-gitops",
        index: 14,
        title: "Terraform IaC & GitOps",
        subtitle: "Declarative infra & ArgoCD sync",
        xpReward: 300,
      },
      {
        id: "observability-finops",
        index: 15,
        title: "Observability & FinOps",
        subtitle: "SLOs, Prometheus & cost control",
        xpReward: 300,
      },
    ],
  },
  {
    id: 7,
    label: "Final Milestone",
    color: "#34d399",
    nodes: [
      {
        id: "platform-architect-boss",
        index: 16,
        title: "Principal Platform Architect",
        subtitle: "Design & survive 10,000 RPS",
        xpReward: 500,
        lessonId: "url-shortener",
        isBoss: true,
      },
    ],
  },
];

export const ALL_ROADMAP_NODES: RoadmapNode[] = ROADMAP_ZONES.flatMap((z) => z.nodes);

/** All nodes that have a real lesson behind them */
export const LESSON_LINKED_NODES = ALL_ROADMAP_NODES.filter((n) => n.lessonId && !n.isBoss);

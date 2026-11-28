export type VisualDiagramType =
  | "wall_of_confusion"
  | "signals_physics"
  | "global_internet"
  | "osi_encapsulator"
  | "transport_tls"
  | "network_packet"
  | "linux_process"
  | "git_ci_flow"
  | "container_layers";

export interface LinuxMissionConfig {
  promptUser: string;
  hostname: string;
  initialDir: string;
  files: Record<string, string>;
  permissions: Record<string, string>; // e.g. "-rw-r--r--"
  services: Record<string, "running" | "stopped" | "failed">;
  ports: { port: number; service: string; state: "LISTEN" | "CLOSED" }[];
  objective: string;
  hints: string[];
  validateSuccess: (state: {
    commandsRun: string[];
    services: Record<string, "running" | "stopped" | "failed">;
    permissions: Record<string, string>;
  }) => { passed: boolean; feedback: string };
}

export interface TrainingModule {
  id: string;
  phase: number;
  phaseTitle: string;
  stepNumber: number;
  title: string;
  duration: string;
  storyHook: string;
  whyItExists: string;
  roleConnection: string;
  visualType: VisualDiagramType;
  keyTakeaways: string[];
  xpReward: number;
  linuxMission?: LinuxMissionConfig;
  quizChallenge?: {
    scenario: string;
    question: string;
    options: { id: string; label: string; outcome: string; isCorrect: boolean }[];
  };
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: "phase1a-signals-history",
    phase: 1,
    phaseTitle: "Phase 1A (1844–1990s): Signal Physics & History",
    stepNumber: 1,
    title: "From Telegraph Sparks to Bits, Text & Pixels",
    duration: "8 min",
    storyHook:
      "Everything starts in 1844 with a copper wire and a spark. Before you ever touch the Cloud or Kubernetes, let's see how human messages became 0s and 1s—and how those bits become the text and colors on your screen.",
    whyItExists:
      "Every network protocol in existence sits on top of physical signals—electrical voltage on copper, laser pulses in glass fiber, or radio waves in air. Understanding bits, ASCII, and RGB demystifies how computers actually 'see' data.",
    roleConnection:
      "When fiber links degrade, Wi-Fi drops packets, or character encodings corrupt APIs, DevOps engineers trace problems all the way down to Layer 1 signals and bit encodings.",
    visualType: "signals_physics",
    keyTakeaways: [
      "1844 Telegraph → 1876 Analog Phone → 1969 ARPANET Packet Switching → Modern Fiber.",
      "Bits travel as Voltage (+5V/0V), Laser Pulses (ON/OFF), or Radio Waves.",
      "Every letter (ASCII/UTF-8) and pixel (24-bit RGB) is just structured 0s and 1s.",
    ],
    xpReward: 150,
    quizChallenge: {
      scenario: "In 1969, ARPANET engineers replaced dedicated telephone circuits with Packet Switching.",
      question: "Why was Packet Switching a revolutionary breakthrough for the Internet?",
      options: [
        {
          id: "share-wires",
          label: "Chopping data into small packets allowed millions of users to share the same physical wires simultaneously.",
          outcome: "Correct! Packet switching eliminated dedicated single-user wires and made the global Internet scalable.",
          isCorrect: true,
        },
        {
          id: "faster-light",
          label: "It made electricity travel faster than the speed of light.",
          outcome: "Physics still applies—speed of light in fiber is ~200,000 km/s, regardless of packet switching.",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase1b-global-internet",
    phase: 1,
    phaseTitle: "Phase 1B: Physical Internet & Scales",
    stepNumber: 3,
    title: "Ocean Cables, Who Owns the Internet, ISPs & PAN/LAN/MAN/WAN",
    duration: "10 min",
    storyHook:
      "You click 'Deploy' in New York and your server in Tokyo responds in 140ms. The Cloud isn't in the sky—your packet literally crossed the Pacific Ocean floor.",
    whyItExists:
      "No single company owns the Internet. Instead, local Tier-3 ISPs, regional Tier-2 ISPs, neutral Internet Exchange Points (IXPs), and Tier-1 subsea cable backbones peer together across PAN, LAN, MAN, and WAN scales.",
    roleConnection:
      "Cloud & SRE engineers choose multi-region architectures, CDNs, and direct cloud interconnects precisely because of physical ocean fiber latency and ISP routing.",
    visualType: "global_internet",
    keyTakeaways: [
      "Subsea fiber-optic cables carry 99% of intercontinental data across ocean floors.",
      "Tier-3 ISPs serve homes; IXPs let networks swap traffic; Tier-1 carriers own global backbones.",
      "PAN (Desk) → LAN (Building) → MAN (City) → WAN (Global Internet).",
    ],
    xpReward: 150,
    quizChallenge: {
      scenario: "Your users in Europe experience 280ms latency because every image is fetched from a single server in Virginia.",
      question: "Why does physical geography cause that delay, and how do Cloud Engineers fix it?",
      options: [
        {
          id: "cdn-edge",
          label: "Light still takes time to cross Atlantic subsea cables; placing a CDN/Edge POP in Europe cuts the physical distance.",
          outcome: "Nailed it! You can't beat the speed of light, so you move cached data physically closer to users.",
          isCorrect: true,
        },
        {
          id: "upgrade-ram",
          label: "Double the server's RAM in Virginia.",
          outcome: "RAM speeds up compute, not the 6,000 km ocean fiber trip!",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase1c-osi-tcpip",
    phase: 1,
    phaseTitle: "Phase 1C: OSI & TCP/IP Models",
    stepNumber: 4,
    title: "The 7 OSI Layers & TCP/IP Encapsulation Deep Dive",
    duration: "12 min",
    storyHook:
      "Why didn't engineers build one giant protocol? Because if Wi-Fi upgraded, every website and email app on Earth would have to be rewritten!",
    whyItExists:
      "The OSI 7-Layer Model (and practical 4-Layer TCP/IP Model) separates networking into modular layers. Data gets wrapped step-by-step from Layer 7 (Application) down to Layer 1 (Physical) like an onion.",
    roleConnection:
      "Every SRE debugs bottom-up or top-down: 'Is Layer 1 plugged in? Does Layer 3 have a route? Is Layer 4 port 443 open? Is Layer 7 returning 500?'",
    visualType: "osi_encapsulator",
    keyTakeaways: [
      "L7 App → L6 Presentation → L5 Session → L4 Transport (Segment/Port) → L3 Network (Packet/IP) → L2 Data Link (Frame/MAC) → L1 Physical (Bits).",
      "TCP/IP maps those 7 layers into 4 practical layers: Application, Transport, Internet, Network Access.",
      "Each layer only talks to the layer directly above and below it.",
    ],
    xpReward: 200,
    quizChallenge: {
      scenario: "You can `ping 54.21.8.9` (ICMP works!), but `curl https://54.21.8.9` hangs with Connection Refused.",
      question: "Using the OSI model, which layer is working vs. which layer is blocking you?",
      options: [
        {
          id: "l3-ok-l4-blocked",
          label: "Layers 1–3 (Physical, MAC, IP routing) are working; Layer 4 (Transport/Port 443) is blocked or closed.",
          outcome: "Masterful debugging! Ping proves L1–L3 work, isolating the fault cleanly to Layer 4+.",
          isCorrect: true,
        },
        {
          id: "l1-broken",
          label: "Layer 1 fiber cable is cut.",
          outcome: "If Layer 1 were cut, `ping` would also fail completely!",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase1d-tcp-udp-tls",
    phase: 1,
    phaseTitle: "Phase 1D: TCP/UDP, Ports & Encryption",
    stepNumber: 5,
    title: "TCP vs UDP, Ports & Why HTTPS/TLS Encryption Exists",
    duration: "10 min",
    storyHook:
      "You're on coffee-shop Wi-Fi logging into your bank. Without encryption, anyone sitting next to you can read your password right out of the air!",
    whyItExists:
      "Layer 4 gives us TCP (reliable 3-way handshake for web/banks) vs. UDP (fast streaming for video/gaming/DNS) plus Ports (0–65,535) to reach specific apps. Layer 6 (TLS) wraps everything in encryption.",
    roleConnection:
      "DevOps engineers configure TLS certificates (Let's Encrypt/ACM), lock down firewall ports, and tune TCP keepalives on Load Balancers.",
    visualType: "transport_tls",
    keyTakeaways: [
      "TCP uses SYN → SYN-ACK → ACK and retransmits lost packets; UDP fires datagrams with zero delay.",
      "IP = Building Address; Port = Apartment Door (22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 5432 Postgres).",
      "TLS/HTTPS uses Asymmetric Keys to safely agree on a fast Symmetric Session Key.",
    ],
    xpReward: 200,
    quizChallenge: {
      scenario: "Your company runs a real-time multiplayer voice chat app.",
      question: "Should voice packets use TCP or UDP, and why?",
      options: [
        {
          id: "use-udp",
          label: "UDP — if a 20ms audio packet drops, re-sending it late causes stutter; better to keep streaming live.",
          outcome: "Spot on! Real-time audio/video chooses UDP's speed over TCP's retransmission.",
          isCorrect: true,
        },
        {
          id: "use-tcp",
          label: "TCP — because voice chat must pause and retransmit every single dropped syllable.",
          outcome: "Paused retransmissions create robotic lag spikes in live calls!",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase2-why-devops",
    phase: 2,
    phaseTitle: "Phase 2 (2009–2010): Why DevOps & Cloud Exist",
    stepNumber: 5,
    title: "The Wall of Confusion & Role of DevOps",
    duration: "6 min",
    storyHook:
      "Now that the global Internet was wired, companies built massive web apps on top of it. By 2010 at Aether Corp, developers zipped code and emailed it to Dave in Operations. Friday 5:00 PM: Dave deployed it, the server crashed, and Dev blamed Ops!",
    whyItExists:
      "Historically, Developers were rewarded for shipping changes fast, while Operations (Sysadmins) were rewarded for keeping servers stable (which meant resisting change). This created 'The Wall of Confusion'. DevOps tore down that wall by uniting code, automation, testing, and infrastructure under shared ownership—and Cloud + Platform Engineering gave teams on-demand, programmable infrastructure.",
    roleConnection:
      "As a DevOps / Cloud / Platform Engineer, your job isn't just clicking buttons—you build the automated highways (CI/CD), resilient compute (Linux, Docker, Kubernetes), and self-service guardrails so developers can ship safely 100 times a day.",
    visualType: "wall_of_confusion",
    keyTakeaways: [
      "Dev wants speed; Ops wants stability—DevOps achieves both through automation.",
      "Treat servers as replaceable 'Cattle', never fragile manual 'Pets'.",
      "A DevOps/Cloud Engineer needs 5 core pillars: Networking, Linux, Git/CI-CD, Containers, and Cloud/K8s.",
    ],
    xpReward: 150,
    quizChallenge: {
      scenario:
        "Elena (VP of Eng) asks why deployments take 6 hours of manual SSH commands and keep breaking on Fridays.",
      question: "What is the root DevOps fix—without spoiling your team's velocity?",
      options: [
        {
          id: "freeze",
          label: "Ban all Friday deployments and add a 2-week manual QA approval board.",
          outcome: "Broke velocity! Features pile up in huge risky batches, making outages even worse when they finally ship.",
          isCorrect: false,
        },
        {
          id: "automate",
          label: "Build an automated CI/CD pipeline with tests and reproducible environments.",
          outcome: "Nailed it! Small, automated, tested changes reduce blast radius and eliminate manual SSH typos.",
          isCorrect: true,
        },
        {
          id: "bigger-server",
          label: "Buy a more expensive bare-metal server and give everyone root SSH access.",
          outcome: "Disaster! More root access means more untracked manual edits and configuration drift.",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase2-linux-sim",
    phase: 3,
    phaseTitle: "Phase 3: Linux & Shell Simulator",
    stepNumber: 6,
    title: "Live Incident: Triage a Crashed Linux Server",
    duration: "12 min",
    storyHook:
      "You SSH into `prod-web-01`. The checkout API is down, and the automated deploy script won't execute. No GUI—just you and a Linux shell.",
    whyItExists:
      "95%+ of cloud servers, containers, and Kubernetes worker nodes run on Linux. When a container crashes or a service hangs, you can't click around—you need Linux filesystem navigation, log inspection, file permissions (`chmod`), and service management (`systemctl`).",
    roleConnection:
      "Every DevOps & SRE engineer uses Linux commands to inspect logs, kill runaway processes, verify open ports, and automate boot scripts.",
    visualType: "linux_process",
    keyTakeaways: [
      "Inspect logs first (`/var/log/checkout.log` or `journalctl`) before guessing.",
      "Scripts need executable permissions (`chmod +x script.sh`) to run.",
      "Use `systemctl status <service>` and `systemctl restart <service>` to recover daemons.",
    ],
    xpReward: 250,
    linuxMission: {
      promptUser: "sre",
      hostname: "prod-web-01",
      initialDir: "/home/sre",
      files: {
        "/var/log/checkout.log":
          "[2026-11-29 02:51:10] INFO Starting checkout-api...\n[2026-11-29 02:51:11] ERROR Missing config: /etc/aether/api.env permission denied or script /opt/aether/start.sh not executable!\n[2026-11-29 02:51:11] FATAL Process exited with status 126.",
        "/opt/aether/start.sh": "#!/bin/bash\necho 'Booting checkout-api on 0.0.0.0:8080'\nexec node /opt/aether/server.js",
        "/home/sre/README.txt":
          "INCIDENT BRIEF:\n1. Check why checkout-api failed (check /var/log/checkout.log)\n2. Fix permissions on /opt/aether/start.sh\n3. Restart the checkout-api service!",
      },
      permissions: {
        "/var/log/checkout.log": "-rw-r--r--",
        "/opt/aether/start.sh": "-rw-r--r--",
        "/home/sre/README.txt": "-rw-r--r--",
      },
      services: {
        "checkout-api": "failed",
        nginx: "running",
      },
      ports: [
        { port: 80, service: "nginx", state: "LISTEN" },
        { port: 8080, service: "checkout-api", state: "CLOSED" },
      ],
      objective:
        "Investigate the failure in `/var/log/checkout.log`, make `/opt/aether/start.sh` executable (`chmod +x`), and restart `checkout-api` (`systemctl restart checkout-api`).",
      hints: [
        "Try reading `/home/sre/README.txt` or `/var/log/checkout.log` using `cat`.",
        "Check permissions on `/opt/aether/start.sh` with `ls -l /opt/aether` — notice the missing `x`!",
        "Run `chmod +x /opt/aether/start.sh` and then `systemctl restart checkout-api`.",
      ],
      validateSuccess: ({ services, permissions }) => {
        const isExec = permissions["/opt/aether/start.sh"]?.includes("x");
        const isRunning = services["checkout-api"] === "running";
        if (!isExec && isRunning) {
          return {
            passed: false,
            feedback: "Service restarted, but /opt/aether/start.sh still lacks executable (+x) permission! It will fail again on next reboot.",
          };
        }
        if (isExec && !isRunning) {
          return {
            passed: false,
            feedback: "Permissions fixed! Now restart the `checkout-api` service using `systemctl restart checkout-api`.",
          };
        }
        if (isExec && isRunning) {
          return {
            passed: true,
            feedback: "Checkout API is back online on port 8080 and start.sh is executable! Incident resolved.",
          };
        }
        return {
          passed: false,
          feedback: "checkout-api is still failed. Inspect /var/log/checkout.log first!",
        };
      },
    },
  },
  {
    id: "phase3-git-cicd",
    phase: 4,
    phaseTitle: "Phase 4: Git, GitHub & CI/CD",
    stepNumber: 7,
    title: "Branching, Pull Requests & Automated Pipelines",
    duration: "10 min",
    storyHook:
      "Two engineers edited `payments.ts` at the same time and pushed straight to `main`. Production broke! How do teams collaborate without stepping on each other?",
    whyItExists:
      "Git tracks every change with an immutable history, while GitHub Pull Requests + CI/CD pipelines ensure no code merges to `main` unless automated tests, linters, and security scans pass.",
    roleConnection:
      "DevOps engineers design GitHub Actions / GitLab CI workflows, enforce branch protection rules, and automate build-test-deploy pipelines.",
    visualType: "git_ci_flow",
    keyTakeaways: [
      "Never push untested code directly to `main`—use feature branches + Pull Requests.",
      "CI (Continuous Integration) automatically runs lint, unit tests, and security scans on every PR.",
      "CD (Continuous Delivery/Deployment) promotes verified artifacts to staging and production.",
    ],
    xpReward: 200,
    quizChallenge: {
      scenario:
        "A developer opens a PR, but tests only run manually on their laptop. In production, a missing dependency breaks the build.",
      question: "Which CI/CD guardrail prevents this from ever reaching `main`?",
      options: [
        {
          id: "ci-check",
          label: "Require a clean CI Runner status check (build + test) on Pull Requests before merging.",
          outcome: "Spot on! Clean-room CI runners catch missing dependencies before code ever hits main.",
          isCorrect: true,
        },
        {
          id: "zip",
          label: "Zip node_modules and commit it into Git.",
          outcome: "Ouch! Committing binaries/dependencies bloats Git history and breaks cross-OS compatibility.",
          isCorrect: false,
        },
      ],
    },
  },
  {
    id: "phase4-docker",
    phase: 5,
    phaseTitle: "Phase 5: Containers & Docker",
    stepNumber: 8,
    title: "Escaping 'Works on My Machine' with Docker",
    duration: "10 min",
    storyHook:
      "The app runs Python 3.12 on Maya's MacBook, but production Linux servers only have Python 3.8. Crashes everywhere!",
    whyItExists:
      "Virtual Machines were heavy (gigabytes per OS). Docker Containers package your application code *plus* its exact runtime, libraries, and dependencies into a lightweight, immutable image that runs identically anywhere.",
    roleConnection:
      "Platform & DevOps engineers write multi-stage Dockerfiles, shrink image sizes, scan containers for CVEs, and push them to Container Registries (ECR/GAR).",
    visualType: "container_layers",
    keyTakeaways: [
      "A Dockerfile is a recipe; an Image is a read-only template; a Container is a running instance.",
      "Containers share the host Linux kernel, making them start in milliseconds vs minutes for VMs.",
      "Multi-stage builds keep production images small and free of build tools/compilers.",
    ],
    xpReward: 220,
    quizChallenge: {
      scenario:
        "Your Docker image is 1.8 GB because it includes the full Node/Go compiler and test files, making Kubernetes pod autoscaling slow.",
      question: "How do you shrink the image to ~40 MB for fast scaling?",
      options: [
        {
          id: "multistage",
          label: "Use a Multi-Stage Dockerfile: compile in a builder stage, then copy only the binary into a slim/distroless final stage.",
          outcome: "Exactly right! Multi-stage builds slash image size, speed up pod pulls, and reduce attack surface.",
          isCorrect: true,
        },
        {
          id: "ssh-in",
          label: "SSH into every running container and delete files manually.",
          outcome: "Anti-pattern! Containers are ephemeral—manual edits disappear as soon as the container restarts.",
          isCorrect: false,
        },
      ],
    },
  },
];

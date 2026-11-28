/**
 * Projects Data Store
 * Exact GitHub Repositories for Abdul Samad Chishti (github.com/abdulsamadchishti07)
 */

export const projectsData = [
  {
    id: "event-booking-ticketing-api",
    title: "Event Booking & Ticketing API",
    category: "fastapi",
    categoryLabel: "Flagship · High-Concurrency API",
    tagline: "FastAPI ticketing backend where 100 simultaneous buyers racing for 20 seats yielded exactly 20 bookings and 0 oversold tickets in PostgreSQL.",
    impactBanner: "0 Oversold (100 VUs / 20 Seats) • ~1,500 req/s Cached Reads (3× Cluster) • 213 CI Tests",
    impactBannerColor: "terracotta",
    githubUrl: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API",
    benchmarkUrl: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API#measured-benchmark-results--performance-analysis",
    liveDocsUrl: "https://booking.abdulsamadchishti.dev/docs",
    description: "High-concurrency event booking and ticketing backend built with FastAPI, PostgreSQL 16, Redis 7, Docker, and Nginx. Checkout writes serialize with PostgreSQL row-level pessimistic locking (SELECT ... FOR UPDATE ordered by id ASC) and 10-minute reservation holds swept every 60s via Redis leader election. Benchmarked locally on a CPU-pinned 3-node Nginx cluster (12-core host): cached event discovery (GET /events?limit=20, 120s k6 arrival-rate ramp) sustained ~1,500 req/s (3.0× over 1 node at ~500 req/s, 4.6 ms median, 39.3 ms p95, 0% errors), while contended checkout writes (POST /bookings) sustained 62–122 req/s (797 ms p95, 0% errors) and passed the 100-buyer / 20-seat race with SUM(quantity) == 20 verified in PostgreSQL.",
    techStack: ["FastAPI", "PostgreSQL 16", "Redis 7", "Docker", "Nginx", "Stripe", "k6", "SQLAlchemy 2.0", "Alembic"],
    techIcons: ["fastapi.svg", "postgresql.svg", "redis.svg", "docker.svg", "database.svg", "server.svg"],
    metrics: [
      { label: "Checkout Race", value: "0 Oversold (20/100)" },
      { label: "Cached Reads", value: "~1,500 req/s (3×)" },
      { label: "Checkout Writes", value: "62–122 req/s" },
      { label: "CI Suite", value: "213 Tests Passing" }
    ],
    architecture: `[ k6 Load Runner ] ──▶ [ Nginx Reverse Proxy (Least-Conn) ]
                                  │
          ┌───────────────────────┼───────────────────────┐
          ▼                       ▼                       ▼
  [ web1 (FastAPI) ]      [ web2 (FastAPI) ]      [ web3 (FastAPI) ]
          │                       │                       │
          └───────────────────────┬───────────────────────┘
                                  │
        ┌─────────────────────────┴─────────────────────────┐
        ▼                                                   ▼
[ Redis 7 Cache & Guards ]                         [ PostgreSQL 16 (ACID) ]
 - Event cache-aside (5m TTL)                       - SELECT ... FOR UPDATE
 - Sliding-window rate limits                       - Deterministic lock (id ASC)
 - Argon2 concurrency cap (10)                      - 10m holds + sweeper task
 - Sweeper leader election                          - Verified: SUM(quantity) == 20
        │                                                   │
        └─────────────────────────┬─────────────────────────┘
                                  ▼
                 [ Stripe Payment & Webhooks ]
                  - HMAC-SHA256 signature verification
                  - Idempotent settlement (450–600 req/s)
                  - Auto-refund on expired/cancelled booking`,
    challenges: [
      {
        title: "Eliminating Double-Booking Under Concurrency",
        desc: "Used PostgreSQL 16 pessimistic row locking (SELECT ... FOR UPDATE ordered deterministically by id ASC to prevent circular deadlocks) paired with 10-minute reservation holds swept every 60s via Redis leader election. In a local k6 race (100 VUs on 20 seats), exactly 20 won (HTTP 201), 80 got HTTP 409, and DB checks confirmed SUM(quantity) == 20."
      },
      {
        title: "Separating Read Scaling from Write Contention",
        desc: "On a CPU-pinned local 3-node Nginx cluster, Redis cache-aside event discovery (GET /events?limit=20, 120s ramp) scaled 3.0× from ~500 req/s to ~1,500 req/s (4.6 ms median, 0% errors). Contended checkout writes (POST /bookings) serialize on PostgreSQL row locks at 62–122 req/s to guarantee zero overselling."
      },
      {
        title: "Stripe Webhook Resiliency & Auto-Refunds",
        desc: "Verified HMAC-SHA256 signatures before branching on event type, guarded against duplicate deliveries, and issued deterministic auto-refunds (idempotency_key=f'auto_refund_{payment_intent_id}') if payment succeeded after a hold expired or booking was cancelled."
      },
      {
        title: "Argon2id CPU Defense & Brute-Force Lockout",
        desc: "Capped concurrent Argon2 hashes at 10 via an atomic Redis Lua counter (returning 429 Retry-After under login floods) and tracked failed attempts per email and client IP for 15-minute lockouts."
      }
    ]
  },
  {
    id: "project-management-api",
    title: "TaskFlow API",
    category: "fastapi",
    categoryLabel: "FastAPI · Multi-Tenant",
    tagline: "Multi-tenant project management REST API with 4-tier workspace RBAC, per-user token_version global logout, and atomic audit logging.",
    impactBanner: "4-Tier Workspace RBAC • Per-User token_version Logout • 27 CI Tests",
    impactBannerColor: "amber",
    githubUrl: "https://github.com/abdulsamadchishti07/Project-Management-API",
    evidenceUrl: "https://github.com/abdulsamadchishti07/Project-Management-API/blob/456ef813c4a7dc18d2d0646a7ce3f428806c1eec/tests/test_rbac.py",
    description: "Multi-tenant project management backend (workspaces -> projects -> tasks -> comments) built with FastAPI, PostgreSQL 16, Redis 7, and Alembic. Enforces a 4-level workspace role hierarchy (owner, admin, member, viewer) plus public/private project access via reusable FastAPI dependencies. Supports email OTP verification, Argon2 hashing, instant global logout by incrementing per-user token_version (no token blacklist needed), soft-deletes, atomic audit logs committed in the same DB transaction, Redis pattern-based cache invalidation, and fail-open rate limiting.",
    techStack: ["FastAPI", "PostgreSQL 16", "Redis 7", "Alembic", "Docker", "GitHub Actions", "Postman"],
    techIcons: ["fastapi.svg", "postgresql.svg", "redis.svg", "database.svg", "docker.svg", "git.svg", "postman.svg"],
    metrics: [
      { label: "Workspace RBAC", value: "4 Role Tiers" },
      { label: "Global Logout", value: "token_version" },
      { label: "Schema History", value: "9 Migrations" },
      { label: "CI & Suites", value: "27 Tests + Postman" }
    ],
    architecture: `Client Request (Workspace Member)
      │
      ▼
[ FastAPI Async Gateway ]
      │
      ├──▶ [ JWT + User.token_version Check ] (Bumped on /logout, no blacklist)
      │
      ├──▶ [ RequireWorkspaceRole: Owner / Admin / Member / Viewer ]
      │
      ├──▶ [ Fail-Open Redis Rate Limiter & Project Cache ]
      │
      ▼
[ PostgreSQL 16 (9 Alembic Migrations) ]
   - Workspaces & Scoped Memberships
   - Public / Private Projects, Tasks & Comments
   - Soft-Deletes & Atomic Same-Transaction Audit Logs`,
    challenges: [
      {
        title: "Workspace-Scoped RBAC & Dual Authorization",
        desc: "Enforced 4-tier workspace boundaries (owner, admin, member, viewer) and public/private project permissions through reusable FastAPI dependencies (RequireWorkspaceRole) verified by tests/test_rbac.py."
      },
      {
        title: "Instant Global Logout via token_version",
        desc: "Stored an integer token_version on each user record and embedded it as the JWT ver claim. Calling /logout increments user.token_version in PostgreSQL, invalidating all active tokens immediately without maintaining a Redis token blacklist."
      },
      {
        title: "Same-Transaction Audit Logging & Soft Deletes",
        desc: "Staged immutable AuditLog entries inside the active SQLAlchemy session (app/audit.py) so audit history commits or rolls back atomically with workspace, project, and task mutations."
      },
      {
        title: "Fail-Open Redis Rate Limiting & CI Verification",
        desc: "Implemented scan_iter cache invalidation and fail-open rate limiting on login/OTP endpoints, paired with Docker Compose health/readiness probes (/health, /ready), Postman collections, and 27 automated tests in GitHub Actions."
      }
    ]
  }
];

/*
 * ==========================================================================
 * Future Projects (Uncomment when ready / completed)
 * ==========================================================================
 *
 * 1. Loan-Approval-ML (https://github.com/abdulsamadchishti07/Loan-Approval-ML)
 * 2. Python-Banking-System-CLI (https://github.com/abdulsamadchishti07/Python-Banking-System-CLI)
 * 3. FastAPI-social-app (https://github.com/abdulsamadchishti07/FastAPI-social-app)
 *
 * ==========================================================================
 */

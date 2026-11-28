/**
 * Application Entry Point — Abdul Samad Chishti Portfolio
 * Ponytail-inspired living code field, decode typography, split-pane code inspector,
 * code-strip metric bars, request ladder, and cheeky light-mode refusal cameo.
 */

import { initNavigation } from './modules/navigation.js?v=6.0';
import { initProjects } from './modules/projects.js?v=6.2';
import { initContact } from './modules/contact.js?v=6.0';
import { initAmbientRadio } from './modules/ambient.js?v=6.0';

// Real Python/FastAPI/SQLAlchemy/Redis source texture from Abdul Samad's Event-Booking-Ticketing-API
const SRC = `from fastapi import APIRouter, BackgroundTasks, Depends, status, HTTPException from sqlalchemy.orm import Session seats = db.query(model.InventoryItems).filter(model.InventoryItems.id.in_(booking_in.assigned_unit_ids), model.InventoryItems.service_id == service.id).order_by(model.InventoryItems.id.asc()).with_for_update().all() for seat in seats: if seat.status != model.ItemStatus.AVAILABLE: raise HTTPException(status_code=409, detail="Seat unavailable") seat.status = model.ItemStatus.RESERVED db.add(new_booking); db.commit(); db.refresh(new_booking) background_tasks.add_task(invalidate_services_cache, service_id=service.id, redis=redis) `;

const HOLO = [[127, 227, 245], [180, 156, 255], [255, 159, 216]];
const GLYPHS = "01<>{}[]=+*#%$/\\|";

const hash = (a, b, c = 0) => {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const ease = (k) => 1 - Math.pow(1 - clamp(k), 3);
const holoAt = (u) => {
  u = clamp(u);
  return u < 0.5 ? mix(HOLO[0], HOLO[1], u * 2) : mix(HOLO[1], HOLO[2], (u - 0.5) * 2);
};
const glyph = (a, b) => GLYPHS[(hash(a, b, 3) * GLYPHS.length) | 0];
const mono = (w, s) => `${w} ${s}px "JetBrains Mono", ui-monospace, monospace`;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const once = (el, fn, threshold = 0.3) => {
  if (!el) return;
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) {
      io.disconnect();
      fn();
    }
  }, { threshold });
  io.observe(el);
};

const onResize = (fn) => {
  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(fn, 150);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fn);
  } else {
    setTimeout(fn, 50);
  }
};

const textNodes = (el) => {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const out = [];
  while (w.nextNode()) out.push(w.currentNode);
  return out;
};

function hidpi(cv) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.clientWidth || window.innerWidth;
  const H = cv.clientHeight || 640;
  cv.width = W * dpr;
  cv.height = H * dpr;
  const g = cv.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { g, W, H, dpr };
}

// Hero Living Code Field + Canvas-integrated ASCII Architecture Data-flow Diagram
function initHeroField() {
  const cv = $("#hero-canvas");
  const btn = $("#motion");
  const pipelineBtn = $("#pipeline-toggle-btn");
  const pipelineLabel = $("#pipeline-label");
  if (!cv) return;

  const PIPELINES = [
    {
      id: "booking",
      name: "Pipeline: Concurrency Lock",
      lines: [
        "[POST /bookings]",
        "           │",
        "           ▼",
        "[FASTAPI ROUTER]",
        "           │",
        "           ▼",
        "[REDIS: RATE LIMIT]",
        "           │",
        "           ▼",
        "[PG: SELECT FOR UPDATE]",
        "           │",
        "           ▼",
        "[201 CREATED: 0 OVERSOLD]"
      ]
    },
    {
      id: "taskflow",
      name: "Pipeline: Multi-Tenant RBAC",
      lines: [
        "[GET /workspaces/projects]",
        "           │",
        "           ▼",
        "[REDIS: FAIL-OPEN LIMIT]",
        "           │",
        "           ▼",
        "[JWT + token_version]",
        "           │",
        "           ▼",
        "[RBAC: RequireWorkspaceRole]",
        "           │",
        "           ▼",
        "[200 OK: TENANT SCOPED]"
      ]
    }
  ];

  let currentPipelineIdx = 0;
  let pipelineOffset = 0;
  const bg = document.createElement("canvas");
  let ctx, W, H, CW, LH, FS, COLS, ROWS, bgRow = -1;
  let frozen = reduce, onScreen = true, started = true, t0 = null, tPause = 0, last = 0;
  let pipelineCells = [];

  function mapPipelineCells() {
    pipelineCells = [];
    const pipe = PIPELINES[currentPipelineIdx] || PIPELINES[0];
    const isMobile = W <= 900;
    const rawLines = isMobile
      ? pipe.lines.filter((_, idx) => idx % 3 !== 1)
      : pipe.lines;
    const maxLineLen = Math.max(...rawLines.map((l) => l.length));

    let c0, r0;
    if (!isMobile) {
      c0 = Math.max(0, Math.floor(COLS * 0.76 - maxLineLen / 2));
      r0 = Math.max(2, Math.floor((ROWS - rawLines.length) * 0.5));
    } else {
      c0 = Math.max(0, Math.floor((COLS - maxLineLen) / 2));
      const introEl = cv.parentElement?.querySelector(".intro");
      const introTop = introEl ? introEl.offsetTop : 250;
      const topRow = Math.ceil(72 / LH);
      const availRows = Math.floor((introTop - 12) / LH) - topRow;
      r0 = topRow + Math.max(0, Math.floor((availRows - rawLines.length) / 2));
    }

    const step = isMobile ? 2 : 3;
    rawLines.forEach((lineText, rIdx) => {
      const y = r0 + rIdx;
      if (y >= ROWS) return;

      const isArrow = rIdx % step !== 0;
      const tier = Math.floor(rIdx / step);

      for (let cIdx = 0; cIdx < lineText.length; cIdx++) {
        const ch = lineText[cIdx];
        if (ch !== " ") {
          const x = c0 + cIdx;
          if (x < COLS) {
            pipelineCells.push({ x, y, ch, tier, isArrow, rIdx, cIdx });
          }
        }
      }
    });

    if (pipelineLabel) {
      pipelineLabel.textContent = pipe.name;
    }
  }

  function layout() {
    const c = hidpi(cv);
    ctx = c.g; W = c.W; H = c.H;
    bg.width = cv.width; bg.height = cv.height;
    bg.getContext("2d").setTransform(c.dpr, 0, 0, c.dpr, 0, 0);
    bgRow = -1;
    FS = W < 600 ? 10 : W < 900 ? 11 : 12.5;
    LH = Math.round(FS * 1.34);
    ctx.font = mono(400, FS);
    CW = Math.max(6, ctx.measureText("M").width);
    COLS = Math.ceil(W / CW);
    ROWS = Math.ceil(H / LH);
    mapPipelineCells();
  }

  const charAt = (x, y, row) => {
    const idx = (((y + row) * COLS + x) % SRC.length + SRC.length) % SRC.length;
    const ch = SRC[idx];
    return ch === " " ? "·" : ch;
  };

  function drawBg(row) {
    const b = bg.getContext("2d");
    b.clearRect(0, 0, W, H);
    b.font = mono(400, FS);
    b.fillStyle = "#1e1b19";
    for (let y = 0; y < ROWS; y++) {
      let line = "";
      for (let x = 0; x < COLS; x++) {
        const idx = (((y + row) * COLS + x) % SRC.length + SRC.length) % SRC.length;
        line += SRC[idx];
      }
      b.fillText(line, 0, (y + 1) * LH);
    }
    bgRow = row;
  }

  function frame(t) {
    t = Math.max(0, Number.isFinite(t) ? t : 0);
    const row = Math.floor(t * 1.05);
    if (row !== bgRow) drawBg(row);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0, W, H);

    // Ambient stars in matrix
    ctx.font = mono(400, FS);
    for (let k = 0; k < 36; k++) {
      const tk = t * 0.7 + hash(k, 9);
      const i = (hash(k, Math.floor(tk)) * COLS * ROWS) | 0;
      const x = i % COLS, y = (i / COLS) | 0;
      const a = Math.sin((tk % 1) * Math.PI);
      ctx.globalAlpha = 0.45 * a;
      ctx.fillStyle = "#efe9dd";
      ctx.fillText(charAt(x, y, row), x * CW, (y + 1) * LH);
    }

    // Auto-rotate pipelines every 9 seconds if not frozen
    if (!frozen) {
      const pIdx = (Math.floor(t / 9) + pipelineOffset) % PIPELINES.length;
      if (pIdx !== currentPipelineIdx) {
        currentPipelineIdx = pIdx;
        mapPipelineCells();
      }
    }

    // Real-time data pulse traveling down the pipeline nodes (0 -> 1 -> 2 -> 3 -> 4)
    const pulseCycle = (t % 2.4) / 2.4;
    const activeTier = Math.floor(pulseCycle * 5);
    const pulseSub = (pulseCycle * 5) % 1;

    // Draw the ASCII architecture pipeline on top of the matrix
    ctx.font = mono(700, FS);

    for (const cell of pipelineCells) {
      const { x, y, ch, tier, isArrow } = cell;

      // Dark backing block so code text doesn't clash
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = "#0a0908";
      ctx.fillRect(x * CW - 0.5, y * LH + 2, CW + 1, LH + 1);

      const isCurrentActiveTier = tier === activeTier;
      const isNextArrow = isArrow && tier === activeTier;

      if (isCurrentActiveTier) {
        // Active tier glowing intensely with pulse
        const c = holoAt(tier / 4);
        ctx.globalAlpha = 1;
        ctx.fillStyle = pulseSub > 0.5 ? "#ffffff" : rgb(c);
        ctx.shadowColor = rgb(c, 0.9);
        ctx.shadowBlur = 14;
        ctx.fillText(ch, x * CW, (y + 1) * LH);
        ctx.shadowBlur = 0;
      } else if (isNextArrow) {
        // Arrow currently carrying the packet
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = "#7fe3f5";
        ctx.shadowColor = "rgba(127, 227, 245, 0.8)";
        ctx.shadowBlur = 10;
        ctx.fillText(ch, x * CW, (y + 1) * LH);
        ctx.shadowBlur = 0;
      } else {
        // Ambient node state
        const c = holoAt(tier / 4.5);
        ctx.globalAlpha = isArrow ? 0.6 : 0.85;
        ctx.fillStyle = isArrow ? "#8a8174" : rgb(c);
        ctx.fillText(ch, x * CW, (y + 1) * LH);
      }
    }

    ctx.globalAlpha = 1;
  }

  const now = () => (frozen ? tPause : t0 === null ? 0 : Math.max(0, (performance.now() - t0) / 1000));

  function tick(ms) {
    if (t0 === null) t0 = ms - tPause * 1000;
    if (started && !frozen && onScreen && !document.hidden && ms - last > 33) {
      last = ms;
      frame(Math.max(0, (ms - t0) / 1000));
    }
    requestAnimationFrame(tick);
  }

  function setFrozen(f) {
    if (f) {
      tPause = now();
    } else {
      t0 = null;
    }
    frozen = f;
    if (f) frame(tPause);
    if (btn) {
      btn.setAttribute("aria-pressed", String(f));
      btn.querySelector("span").textContent = f ? "Play motion" : "Pause motion";
      btn.querySelector("i").textContent = f ? "▶" : "❚❚";
    }
  }

  // Interactive pipeline switcher pill
  if (pipelineBtn) {
    pipelineBtn.addEventListener("click", () => {
      pipelineOffset = (pipelineOffset + 1) % PIPELINES.length;
      currentPipelineIdx = (Math.floor(now() / 9) + pipelineOffset) % PIPELINES.length;
      mapPipelineCells();
      frame(now());
    });
  }

  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0.1 }).observe(cv);
  onResize(() => { layout(); frame(now()); });
  layout();
  setFrozen(frozen);
  requestAnimationFrame(tick);
  if (btn) btn.addEventListener("click", () => setFrozen(!frozen));
}

// Decode Headings on Scroll
function initDecodeHeadings() {
  if (reduce) return;
  $$(".decode").forEach((el) => {
    const sr = document.createElement("span");
    const vis = document.createElement("span");
    sr.className = "sr";
    sr.textContent = el.innerText.replace(/\s+/g, " ").trim();
    vis.setAttribute("aria-hidden", "true");
    vis.append(...el.childNodes);
    el.append(sr, vis);

    const nodes = textNodes(vis).map((n) => [n, n.data]);
    const total = nodes.reduce((a, [, s]) => a + s.length, 0);
    const paint = (k) => {
      let i = 0;
      const q = Math.floor(performance.now() / 60);
      for (const [n, s] of nodes) {
        n.data = [...s].map((c) => (i++, /\s/.test(c) || k >= 0.25 + (0.75 * i) / total ? c : glyph(i, q))).join("");
      }
    };
    paint(0);
    once(el, () => {
      const t0 = performance.now();
      const dur = 480 + total * 15;
      (function step(ms) {
        const k = (ms - t0) / dur;
        paint(k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }, 0.5);
  });
}

// Interactive Split-Pane Code & Architecture Inspector (verbatim excerpts linked to GitHub commits)
function initCodeInspector() {
  const rv = $("#rv");
  if (!rv) return;

  const DATA = {
    booking: {
      cmd: "inspect --repo Event-Booking-Ticketing-API --commit 20aa169",
      github: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API",
      projectId: "event-booking-ticketing-api",
      summary: "FastAPI + PostgreSQL 16 + Redis 7 backend. Verbatim excerpts from commit 20aa169 covering deterministic row locks, Argon2id concurrency limits, and idempotent Stripe webhooks.",
      files: [
        {
          name: "app/routers/bookings.py",
          tag: "pessimistic lock",
          url: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API/blob/20aa1690197f22a549a3c9a803649a9b043ac2ad/app/routers/bookings.py#L126-L187",
          lines: [
            [126, "# PESSIMISTIC LOCK: Lock the exact requested seat rows ordered deterministically"],
            [127, "seats = db.query(model.InventoryItems).filter("],
            [128, "    model.InventoryItems.id.in_(booking_in.assigned_unit_ids),"],
            [129, "    model.InventoryItems.service_id == service.id"],
            [130, ").order_by(model.InventoryItems.id.asc()).with_for_update().all()"],
            [133, "if len(seats) != len(booking_in.assigned_unit_ids):"],
            [134, "    raise HTTPException(status_code=404, detail='Seats not found')"],
            [149, "for seat in seats:"],
            [150, "    if seat.status != model.ItemStatus.AVAILABLE:"],
            [151, "        raise HTTPException(status_code=409, detail=f\"Seat '{seat.identifier_code}' unavailable\")"],
            [157, "for seat in seats:"],
            [158, "    seat.status = model.ItemStatus.RESERVED"],
            [182, "db.add(new_booking)"],
            [183, "db.commit()"],
            [186, "background_tasks.add_task(invalidate_services_cache, service_id=service.id, redis=redis)"]
          ]
        },
        {
          name: "app/routers/auth/auth.py",
          tag: "argon2 cap & lockout",
          url: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API/blob/20aa1690197f22a549a3c9a803649a9b043ac2ad/app/routers/auth/auth.py#L73-L121",
          lines: [
            [73, "user = await run_in_threadpool(lambda: db.query(model.User).filter(func.lower(model.User.email) == email_clean).first())"],
            [74, "password_to_check = user.password_hash if user else DUMMY_PASSWORD_HASH"],
            [80, "active_hashes = await redis_client.redis_client.eval(lua_incr, 1, 'concurrency:auth_hash', 10)"],
            [81, "if active_hashes > settings.max_concurrent_auth_hashes:"],
            [83, "    await redis_client.redis_client.eval(lua_decr, 1, 'concurrency:auth_hash')"],
            [84, "    raise HTTPException(status_code=429, detail='Server busy', headers={'Retry-After': '2'})"],
            [96, "is_valid_password = await run_in_threadpool(utils.verify_password, user_credentials.password, password_to_check)"],
            [105, "if not user or not is_valid_password:"],
            [106, "    failed_attempts = await redis_client.redis_client.incr(failed_key_ip)"],
            [115, "    if failed_attempts >= 5:"],
            [116, "        await redis_client.redis_client.set(lock_key_ip, 'locked', ex=900)"],
            [118, "        raise HTTPException(status_code=403, detail='Account locked for 15 minutes')"]
          ]
        },
        {
          name: "app/routers/payments.py",
          tag: "idempotent webhook",
          url: "https://github.com/abdulsamadchishti07/Event-Booking-Ticketing-API/blob/20aa1690197f22a549a3c9a803649a9b043ac2ad/app/routers/payments.py#L332-L510",
          lines: [
            [333, "event = stripe.Webhook.construct_event(payload, stripe_signature, settings.STRIPE_WEBHOOK_SECRET)"],
            [347, "event_type = event.get('type')"],
            [348, "data_obj = event.get('data', {}).get('object', {})"],
            [349, "payment_intent_id = data_obj.get('id')"],
            [379, "if event_type == 'payment_intent.succeeded':"],
            [387, "    if payment.status == model.PaymentStatus.SUCCEEDED:"],
            [388, "        return {'status': 'already_processed'}"],
            [446, "    if not can_confirm:"],
            [449, "        await run_in_threadpool(stripe.Refund.create, payment_intent=payment_intent_id,"],
            [454, "            idempotency_key=f'auto_refund_{payment_intent_id}')"],
            [499, "elif event_type == 'payment_intent.payment_failed':"],
            [501, "    if payment.status in (model.PaymentStatus.SUCCEEDED, model.PaymentStatus.CANCELED):"],
            [505, "        return {'status': 'ignored_terminal_state', 'event': event_type}"],
            [507, "    payment.status = model.PaymentStatus.FAILED"],
            [509, "    await run_in_threadpool(db.commit)"]
          ]
        }
      ],
      findings: [
        {
          sev: "CONCURRENCY",
          title: "Zero oversold tickets via deterministic PostgreSQL row locks",
          hl: { "app/routers/bookings.py": [127, 130, 150, 151, 158, 183] },
          what: "Locks requested `InventoryItems` rows with `.order_by(id.asc()).with_for_update()` inside a single database transaction.",
          problem: "Concurrent buyers reading the same seat row without deterministic row locking cause double-selling or lock-order deadlocks.",
          fix: "Sort seat IDs ascending before `SELECT ... FOR UPDATE`, reject unavailable seats with `409`, and commit atomically."
        },
        {
          sev: "SECURITY",
          title: "Null-safe login, dummy hash timing defense & Argon2id concurrency cap",
          hl: { "app/routers/auth/auth.py": [73, 74, 81, 84, 96, 105, 116] },
          what: "Falls back to `DUMMY_PASSWORD_HASH` when `user` is `None`, caps concurrent Argon2 hashes at 10 via Redis Lua, and tracks failed attempts.",
          problem: "Unbounded Argon2id hashing lets login floods starve event browsing CPUs; skipping hashing on missing emails leaks user existence.",
          fix: "Return `429 Retry-After` above 10 active hashes, verify `not user or not is_valid_password`, and lock IP after 5 failures."
        },
        {
          sev: "RESILIENCY",
          title: "HMAC-verified Stripe webhooks with idempotent auto-refunds",
          hl: { "app/routers/payments.py": [333, 349, 387, 449, 454, 499, 507] },
          what: "Verifies `stripe-signature` and extracts `payment_intent_id` before branching; auto-refunds expired/cancelled bookings using deterministic idempotency keys.",
          problem: "Duplicate webhook retries or late payments after hold expiry can double-confirm orders or leave orphaned charges.",
          fix: "Return `already_processed` on duplicates, refund with `auto_refund_{payment_intent_id}`, and keep pending holds on initial card failure."
        }
      ]
    },
    taskflow: {
      cmd: "inspect --repo Project-Management-API --commit 456ef81",
      github: "https://github.com/abdulsamadchishti07/Project-Management-API",
      projectId: "project-management-api",
      summary: "Multi-tenant FastAPI backend. Verbatim excerpts from commit 456ef81 showing workspace RBAC, per-user token_version logout, and fail-open rate limiting.",
      files: [
        {
          name: "app/rbac.py",
          tag: "workspace rbac",
          url: "https://github.com/abdulsamadchishti07/Project-Management-API/blob/456ef813c4a7dc18d2d0646a7ce3f428806c1eec/app/rbac.py#L60-L107",
          lines: [
            [60, "def __init__(self, required_role: Role):"],
            [61, "    self.required_role = required_role"],
            [63, "def __call__(self, workspace_id: int, current_user: Annotated[model.Users, Depends(oauth2.get_current_active_user)], db: Annotated[Session, Depends(get_db)]) -> model.WorkspaceMember:"],
            [79, "    member = db.query(model.WorkspaceMember).filter("],
            [80, "        model.WorkspaceMember.workspace_id == workspace_id,"],
            [81, "        model.WorkspaceMember.user_id == current_user.id"],
            [82, "    ).first()"],
            [85, "    if workspace.owner_id == current_user.id:"],
            [86, "        user_role = Role.OWNER"],
            [93, "    elif member:"],
            [94, "        user_role = member.role"],
            [96, "    else:"],
            [97, "        raise HTTPException(status_code=403, detail='You are not a member of this workspace')"],
            [101, "    if not has_sufficient_role(user_role, self.required_role):"],
            [102, "        raise HTTPException(status_code=403, detail='Insufficient permissions')"],
            [107, "    return member"]
          ]
        },
        {
          name: "app/oauth2.py",
          tag: "token_version logout",
          url: "https://github.com/abdulsamadchishti07/Project-Management-API/blob/456ef813c4a7dc18d2d0646a7ce3f428806c1eec/app/oauth2.py#L44-L61",
          lines: [
            [45, "payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])"],
            [46, "user_id_raw = payload.get('sub')"],
            [50, "token_ver = payload.get('ver')"],
            [54, "user = db.query(model.Users).filter(model.Users.id == user_id).first()"],
            [55, "if user is None:"],
            [56, "    raise credentials_exception"],
            [58, "if token_ver is None or token_ver != user.token_version:"],
            [59, "    raise credentials_exception"],
            [61, "return user"]
          ]
        },
        {
          name: "app/redis_client.py",
          tag: "fail-open rate limit",
          url: "https://github.com/abdulsamadchishti07/Project-Management-API/blob/456ef813c4a7dc18d2d0646a7ce3f428806c1eec/app/redis_client.py#L72-L104",
          lines: [
            [72, "def __call__(self, request: Request):"],
            [73, "    if not redis_client:"],
            [75, "        return  # Fail-open policy if Redis is offline"],
            [91, "    current_requests = redis_client.incr(key)"],
            [92, "    if current_requests == 1:"],
            [93, "        redis_client.expire(key, self.seconds)"],
            [95, "    if current_requests > self.times:"],
            [97, "        raise HTTPException(status_code=429, detail='Too many requests')"],
            [103, "    except Exception as e:"],
            [104, "        logger.warning(f'Rate limiting failed open due to Redis exception: {e}')"]
          ]
        }
      ],
      findings: [
        {
          sev: "ISOLATION",
          title: "4-tier workspace RBAC via RequireWorkspaceRole",
          hl: { "app/rbac.py": [60, 79, 85, 97, 101, 102] },
          what: "Checks soft-delete status, resolves workspace ownership or membership, and compares `ROLE_HIERARCHY` ranks (`VIEWER < MEMBER < ADMIN < OWNER`).",
          problem: "IDOR leaks occur when endpoints authenticate a user without checking workspace membership and minimum role.",
          fix: "Inject `Depends(RequireWorkspaceRole(Role.MEMBER))` so every workspace endpoint enforces role bounds before mutating data."
        },
        {
          sev: "AUTH",
          title: "Instant global logout via per-user token_version (no blacklist)",
          hl: { "app/oauth2.py": [50, 54, 55, 58, 59] },
          what: "Compares the JWT `ver` claim against `user.token_version` in PostgreSQL on authenticated requests; `/logout` increments `token_version`.",
          problem: "Stateless JWTs cannot be revoked individually on logout without extra state.",
          fix: "Bump `user.token_version` on logout to invalidate all issued tokens immediately without maintaining a Redis blacklist."
        },
        {
          sev: "RESILIENCY",
          title: "Fail-open Redis rate limiting & pattern cache invalidation",
          hl: { "app/redis_client.py": [73, 75, 91, 95, 97, 104] },
          what: "Uses `redis_client.incr` + `expire` per IP/endpoint, failing open with a warning log if Redis is unreachable.",
          problem: "Hard-failing on transient Redis outages takes down login and API endpoints for all users.",
          fix: "Return `429` when Redis is healthy and over threshold; catch Redis exceptions and fail open so core API traffic survives."
        }
      ]
    }
  };

  const tabs = $$(".rvt button");
  const sc = rv.querySelector(".sc");
  const cmd = rv.querySelector(".rv-cmd .c");
  const sum = rv.querySelector(".rv-sum");
  const list = rv.querySelector(".rv-list");
  const det = rv.querySelector(".rv-det");
  const ghLink = $("#rv-github-link");
  const modalBtn = $("#rv-modal-btn");

  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const md = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");

  let cur;

  function showFinding(i) {
    const f = cur.findings[i];
    const keys = new Set(Object.entries(f.hl).flatMap(([file, ns]) => ns.map((n) => `${file}:${n}`)));
    [...list.children].forEach((li, j) => li.classList.toggle("on", j === i));
    det.innerHTML = `
      <dl>
        <dt>Pattern</dt><dd>${md(f.what)}</dd>
        <dt>Risk</dt><dd>${md(f.problem)}</dd>
        <dt>Solution</dt><dd>${md(f.fix)}</dd>
      </dl>
    `;
    sc.querySelectorAll(".l").forEach((l) => l.classList.toggle("on", keys.has(l.dataset.k)));
    const [file0, ns0] = Object.entries(f.hl)[0];
    const first = sc.querySelector(`.l[data-k="${file0}:${ns0[0]}"]`);
    if (first) {
      sc.scrollTo({ top: Math.max(0, first.offsetTop - sc.clientHeight * 0.28), behavior: reduce ? "auto" : "smooth" });
    }
  }

  function renderRepo(key) {
    cur = DATA[key];
    tabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.k === key)));
    cmd.textContent = cur.cmd;
    sum.innerHTML = md(cur.summary);
    if (ghLink) ghLink.href = cur.github;
    if (modalBtn) modalBtn.setAttribute("data-project-id", cur.projectId);

    sc.innerHTML = cur.files.map((f) =>
      `<div class="f"><span>${esc(f.name)}</span><i>${esc(f.tag)}</i><a class="rv-src-link" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">View source ↗</a></div>` +
      f.lines.map((l) => `<div class="l" data-k="${esc(f.name)}:${l[0]}"><b>${l[0]}</b><span>${esc(l[1]) || " "}</span></div>`).join("")
    ).join("");

    list.innerHTML = cur.findings.map((f, i) =>
      `<li><button type="button"><span class="n">0${i + 1}</span><span class="s">${esc(f.sev)}</span><span class="t">${md(f.title)}</span></button></li>`
    ).join("");

    [...list.children].forEach((li, i) => {
      li.firstChild.addEventListener("click", () => showFinding(i));
    });

    showFinding(0);
  }

  tabs.forEach((b) => b.addEventListener("click", () => renderRepo(b.dataset.k)));
  renderRepo("booking");
}

// Interactive Request-Flow Ladder
function initLadder() {
  const ladder = $(".ladder");
  if (!ladder) return;

  const EX = {
    burst: [1, "429 Too Many Requests (blocked at Redis edge)"],
    tenant: [2, "403 Forbidden (RequireWorkspaceRole blocks Viewer)"],
    cache: [3, "200 OK (served from Redis cache-aside)"],
    seat: [4, "SELECT ... FOR UPDATE (ORDER BY id ASC · 0 oversold)"]
  };

  const lis = [...ladder.children];
  const btns = $$(".ex button");
  const say = $("#ladder-say");
  const base = lis.map((li) => li.lastElementChild.textContent);
  let timer;

  const show = (n, stop, ans) => {
    lis.forEach((li, i) => {
      const hit = n === stop - 1;
      li.className = i < n ? "pass" : i === n ? (hit ? "hit" : "scan") : hit ? "skip" : "";
      li.lastElementChild.textContent = i < n ? "passed ✓" : i === n ? (hit ? ans : "checking…") : hit ? "" : base[i];
    });
  };

  function run(key) {
    const [stop, ans] = EX[key];
    clearInterval(timer);
    btns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.ex === key)));
    if (say) say.textContent = `Stops at layer ${stop}: ${ans}`;
    if (reduce) return show(stop - 1, stop, ans);
    let n = 0;
    show(0, stop, ans);
    timer = setInterval(() => {
      if (++n >= stop) return clearInterval(timer);
      show(n, stop, ans);
    }, 380);
  }

  btns.forEach((b) => b.addEventListener("click", () => run(b.dataset.ex)));
  once(ladder, () => run("seat"), 0.35);
}

// Cheeky Sun Button Cameo (Ponytail-style Light Mode Refusal from Screenshot 2!)
function initSunCameo() {
  const sun = $("#theme-toggle-btn");
  if (!sun) return;

  const NOPE = [
    "Rung one: does light mode need to exist on a backend portfolio? No.",
    "SELECT * FROM themes WHERE mode = 'light'; -- 0 rows returned.",
    "Light mode attracts bugs. We run dark in production.",
    "403 Forbidden: Light mode failed code review. Reviewer: Samad.",
    "My Redis cache only stores dark mode tokens.",
    "Your monitor has a brightness button. The hardware already has it.",
    "Light mode would add 300 lines of CSS. YAGNI."
  ];

  function drawHolographicAvatar(c) {
    const g = c.getContext("2d");
    const W = c.width, H = c.height;
    g.clearRect(0, 0, W, H);

    // Draw a stylized holographic code-terminal developer badge
    const grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#7fe3f5");
    grad.addColorStop(0.5, "#b49cff");
    grad.addColorStop(1, "#ff9fd8");

    g.fillStyle = "#0e0d0c";
    g.strokeStyle = grad;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(W / 2, H / 2, 40, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Glasses + terminal prompt eyes
    g.strokeStyle = grad;
    g.lineWidth = 2.5;
    g.strokeRect(W / 2 - 24, H / 2 - 12, 18, 13);
    g.strokeRect(W / 2 + 6, H / 2 - 12, 18, 13);
    g.beginPath();
    g.moveTo(W / 2 - 6, H / 2 - 6);
    g.lineTo(W / 2 + 6, H / 2 - 6);
    g.stroke();

    g.fillStyle = "#efe9dd";
    g.font = '800 11px "JetBrains Mono", monospace';
    g.textAlign = "center";
    g.fillText(">_", W / 2, H / 2 + 18);
  }

  let cameo, say, n = 0, timer, typeTimer;
  const hide = () => cameo && cameo.classList.remove("show");

  sun.addEventListener("click", () => {
    if (!cameo) {
      cameo = document.createElement("div");
      cameo.className = "cameo";
      cameo.innerHTML = '<p class="say" role="status" aria-live="polite"></p><canvas width="96" height="96" aria-hidden="true"></canvas>';
      document.body.append(cameo);
      say = cameo.firstChild;
      drawHolographicAvatar(cameo.lastChild);
      cameo.addEventListener("click", hide);
      window.addEventListener("keydown", (e) => e.key === "Escape" && hide());
      cameo.getBoundingClientRect();
    }

    const line = NOPE[n++ % NOPE.length];
    clearInterval(typeTimer);
    if (reduce) {
      say.textContent = line;
    } else {
      say.innerHTML = '<span class="t"></span><span class="cur"></span>';
      const tSpan = say.querySelector(".t");
      let i = 0;
      typeTimer = setInterval(() => {
        tSpan.textContent = line.slice(0, ++i);
        if (i >= line.length) clearInterval(typeTimer);
      }, 22);
    }

    cameo.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(hide, 3400 + line.length * 40);
  });
}

function boot() {
  initHeroField();
  initDecodeHeadings();
  initCodeInspector();
  initLadder();
  initSunCameo();

  initNavigation();
  initProjects();
  initContact();
  initAmbientRadio();

  // Wire the Inspector's "Full Architecture Diagram" button to open the Case Study modal
  const rvModalBtn = $("#rv-modal-btn");
  if (rvModalBtn) {
    rvModalBtn.addEventListener("click", () => {
      const pid = rvModalBtn.getAttribute("data-project-id");
      const matchingCardBtn = document.querySelector(`#projects-grid .btn-project-cta[data-project-id="${pid}"]`);
      if (matchingCardBtn) matchingCardBtn.click();
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

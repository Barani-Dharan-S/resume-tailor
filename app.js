"use strict";

/* Resume Tailor — standalone; optional Unified Memory sync (key in localStorage only).
   Profile: Barani Dharan S, Java backend, Bengaluru, TCS BaNCS.
   Spring Boot / microservices = production. Kafka = learning. */

const PROFILE = {
  name: "Barani Dharan S",
  title: "Java Backend Developer",
  location: "Bengaluru",
  experienceYears: 4,
  expectedLpaMin: 14,
  noticeDays: 60,
  noticeNote: "60 days, negotiable 30-60",
  summaryBase:
    "Java Backend Developer with ~4 years at TCS working on TCS BaNCS enterprise banking applications, including trade-finance modules, production support, defect/log/database/API troubleshooting, releases and coordinating a team of about six."
};

/* category: production | project | learning
   weight in scoring is derived from category. aliases are matched case-insensitively. */
const SKILLS = [
  // Production
  { name: "Java", category: "production", aliases: ["java"], prep: "Core Java, OOP, collections, generics, Comparator vs Comparable, streams, exception handling" },
  { name: "Spring Boot", category: "production", aliases: ["spring boot", "springboot"], prep: "Spring Boot auto-configuration, starters, profiles, Actuator, @Valid, @Transactional" },
  { name: "Spring", category: "production", aliases: ["spring framework", "spring mvc", "spring core"], prep: "IoC/DI, bean lifecycle, AOP, proxies, singleton scope and thread-safety" },
  { name: "Microservices", category: "production", aliases: ["microservices", "micro-services", "microservice"], prep: "Service boundaries, API gateway, resilience patterns, distributed data, why not a monolith" },
  { name: "REST APIs", category: "production", aliases: ["rest api", "restful", "rest apis", "rest"], prep: "REST design, status codes, pagination (offset vs cursor), idempotency, versioning" },
  { name: "SOAP", category: "production", aliases: ["soap", "wsdl"], prep: "SOAP vs REST, WSDL, legacy integration" },
  { name: "Hibernate", category: "production", aliases: ["hibernate"], prep: "Hibernate session, caching, N+1 problem, lazy vs eager loading" },
  { name: "JPA", category: "production", aliases: ["jpa", "spring data jpa"], prep: "JPA entities, relationships, transactions, optimistic vs pessimistic locking" },
  { name: "SQL", category: "production", aliases: ["sql"], prep: "Joins, indexes, query optimisation, transactions and isolation levels" },
  { name: "Oracle", category: "production", aliases: ["oracle"], prep: "Oracle SQL, PL/SQL basics, execution plans" },
  { name: "IBM DB2", category: "production", aliases: ["db2", "ibm db2"], prep: "DB2 SQL and production troubleshooting" },
  { name: "Struts", category: "production", aliases: ["struts"], prep: "Struts 6 legacy flow and Strangler Fig modernisation to Spring/REST" },
  { name: "JavaScript", category: "production", aliases: ["javascript", "jquery"], prep: "JavaScript/jQuery in legacy banking UI" },
  { name: "Maven", category: "production", aliases: ["maven"], prep: "Maven lifecycle, dependency management" },
  { name: "Git", category: "production", aliases: ["git", "github"], prep: "Git branching, pull requests, conflict resolution" },
  { name: "Jenkins", category: "production", aliases: ["jenkins", "ci/cd", "cicd", "ci cd"], prep: "CI/CD pipeline stages, build/test/deploy, rollback" },
  { name: "Banking Domain", category: "production", aliases: ["banking", "bfsi", "fintech", "payments", "trade finance", "ledger"], prep: "Banking domain, trade finance, ledger, idempotent payment callbacks, reconciliation" },
  { name: "Production Support", category: "production", aliases: ["production support", "incident", "on-call", "on call", "troubleshooting"], prep: "Incident handling, log analysis, root-cause analysis, release coordination" },
  { name: "Multithreading", category: "production", aliases: ["multithreading", "concurrency", "thread"], prep: "Threads, ExecutorService, race conditions, ConcurrentHashMap, atomics, locks" },
  { name: "Unit Testing", category: "production", aliases: ["junit", "mockito", "unit testing", "unit test"], prep: "JUnit 5, Mockito, mocking service interfaces, test coverage" },

  // Project / hands-on
  { name: "Spring Security", category: "project", aliases: ["spring security"], prep: "Spring Security filter chain, authentication vs authorisation" },
  { name: "JWT", category: "project", aliases: ["jwt", "json web token"], prep: "JWT structure, signing, expiry, refresh tokens, stateless auth trade-offs" },
  { name: "PostgreSQL", category: "project", aliases: ["postgresql", "postgres"], prep: "PostgreSQL indexing, transactions, JSONB" },
  { name: "React", category: "project", aliases: ["react", "reactjs"], prep: "React components, hooks, API integration (personal projects)" },
  { name: "Spring Data", category: "project", aliases: ["spring data"], prep: "Spring Data repositories, derived queries, pagination" },
  { name: "gRPC", category: "project", aliases: ["grpc"], prep: "gRPC vs REST, Protocol Buffers" },

  // Learning
  { name: "Kafka", category: "learning", aliases: ["kafka"], prep: "Kafka topics/partitions, consumer groups, offsets, exactly-once vs at-least-once, DLQ" },
  { name: "Redis", category: "learning", aliases: ["redis", "caching", "cache"], prep: "Redis vs in-memory cache, TTL, cache invalidation, distributed caching" },
  { name: "Docker", category: "learning", aliases: ["docker", "container"], prep: "Dockerfile, image layers, containers vs VMs" },
  { name: "Kubernetes", category: "learning", aliases: ["kubernetes", "k8s"], prep: "Pods, deployments, services, scaling basics" },
  { name: "AWS / Cloud", category: "learning", aliases: ["aws", "azure", "gcp", "cloud"], prep: "Cloud basics: compute, storage, managed DB, deployment models" },
  { name: "OAuth2", category: "learning", aliases: ["oauth", "oauth2"], prep: "OAuth2 flows, authorisation code, client credentials" },
  { name: "Resilience4j", category: "learning", aliases: ["resilience4j", "circuit breaker", "rate limiter", "bulkhead"], prep: "Circuit breaker, retry, rate limiter, bulkhead, time limiter, fallback ordering" },
  { name: "System Design", category: "learning", aliases: ["system design", "distributed systems", "distributed system", "scalability", "scalable", "high availability"], prep: "System design: async queues, backpressure, idempotency, state machines, scaling reads/writes" },
  { name: "NoSQL", category: "learning", aliases: ["nosql", "mongodb", "dynamodb", "cassandra"], prep: "NoSQL data modelling, when not to use a relational DB" },
  { name: "RabbitMQ", category: "learning", aliases: ["rabbitmq", "message queue", "messaging"], prep: "Queues vs topics, ack/retry/DLQ patterns" }
];

/* Recognised JD keywords that are NOT in the profile -> reported as gaps. */
const GAP_KEYWORDS = [
  "Angular", "Vue", "Node.js", "Python", "Go", "Golang", "Rust", "Scala", "Kotlin",
  "C++", "C#", ".NET", "PHP", "Ruby", "Terraform", "Ansible", "Elasticsearch",
  "Spark", "Hadoop", "Airflow", "GraphQL", "WebFlux", "Reactive", "Quarkus",
  "Micronaut", "Camunda", "MuleSoft", "Salesforce", "SAP", "Android", "iOS",
  "Flutter", "Machine Learning", "Data Science", "Blockchain", "Solidity"
];

const CATEGORY_WEIGHT = { production: 1, project: 0.75, learning: 0.4 };
const HISTORY_KEY = "resume-tailor-history-v1";
const UM_URL = "https://unified-memory.onrender.com";
const UM_KEY_STORAGE = "resume-tailor-um-api-key";
let lastResult = null;

const $ = (id) => document.getElementById(id);

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsAlias(text, alias) {
  const pattern = new RegExp("(^|[^a-z0-9+#.])" + escapeRegExp(alias) + "([^a-z0-9+#]|$)", "i");
  return pattern.test(text);
}

function analyse(jd, company, role) {
  const text = " " + jd.toLowerCase() + " ";
  const matched = [];
  for (const skill of SKILLS) {
    if (skill.aliases.some((a) => containsAlias(text, a))) matched.push(skill);
  }
  // "Spring" alone also appears inside "Spring Boot" — keep both only if Spring is mentioned separately.
  const gaps = GAP_KEYWORDS.filter((k) => containsAlias(text, k.toLowerCase()));

  const totalKeywords = matched.length + gaps.length;
  let score = 0;
  if (totalKeywords > 0) {
    const earned = matched.reduce((sum, s) => sum + CATEGORY_WEIGHT[s.category], 0);
    score = Math.round((earned / totalKeywords) * 100);
  }
  // Small bonus for core stack presence, capped at 100.
  const core = ["Java", "Spring Boot", "Microservices", "REST APIs"];
  const coreHits = core.filter((c) => matched.some((m) => m.name === c)).length;
  if (totalKeywords > 0) score = Math.min(100, score + coreHits * 2);

  const risks = riskFlags(jd, matched, gaps);
  const sections = buildSections(jd, company, role, matched, gaps);

  return {
    id: Date.now(),
    date: new Date().toISOString(),
    company: company || "Company",
    role: role || "Java Backend Developer",
    jd,
    score,
    matched: matched.map((m) => ({ name: m.name, category: m.category })),
    gaps,
    risks,
    sections
  };
}

function riskFlags(jd, matched, gaps) {
  const risks = [];
  const lower = jd.toLowerCase();

  // Experience: e.g. "6-10 years", "8+ years", "minimum 7 years"
  const expMatches = [...lower.matchAll(/(\d+)\s*(?:-|–|to)?\s*(\d+)?\s*\+?\s*(?:years|yrs)/g)];
  let maxExp = 0;
  for (const m of expMatches) {
    const lo = parseInt(m[1], 10);
    if (lo > maxExp && lo <= 25) maxExp = lo;
  }
  if (maxExp >= 8) risks.push(`Experience: JD asks ${maxExp}+ years; profile is ~${PROFILE.experienceYears} years — likely a seniority stretch.`);
  else if (maxExp >= 6) risks.push(`Experience: JD asks ${maxExp}+ years; profile is ~${PROFILE.experienceYears} years — be ready to justify depth.`);

  // Notice period
  if (/immediate joiner|immediately available|join immediately/.test(lower)) {
    risks.push(`Notice period: JD wants an immediate joiner; profile notice is ${PROFILE.noticeNote} days.`);
  } else {
    const notice = lower.match(/notice period[^0-9]{0,20}(\d+)\s*days/);
    if (notice && parseInt(notice[1], 10) < 30) {
      risks.push(`Notice period: JD mentions ${notice[1]} days; profile notice is ${PROFILE.noticeNote} days.`);
    }
  }

  // Location
  const locations = ["hyderabad", "chennai", "pune", "mumbai", "delhi", "gurgaon", "gurugram", "noida", "kolkata", "ahmedabad", "kochi", "coimbatore"];
  const otherCity = locations.find((c) => lower.includes(c));
  const bengaluru = /bengaluru|bangalore/.test(lower);
  const remote = /remote|work from home|wfh/.test(lower);
  if (otherCity && !bengaluru && !remote) {
    risks.push(`Location: JD mentions ${otherCity[0].toUpperCase() + otherCity.slice(1)} with no Bengaluru/remote mention; profile is Bengaluru-based.`);
  }

  // Salary: e.g. "10-14 LPA", "up to 12 lpa"
  const salary = lower.match(/(\d+(?:\.\d+)?)\s*(?:-|–|to)?\s*(\d+(?:\.\d+)?)?\s*lpa/);
  if (salary) {
    const hi = salary[2] ? parseFloat(salary[2]) : parseFloat(salary[1]);
    if (hi < PROFILE.expectedLpaMin) {
      risks.push(`Salary: JD band tops at ~${hi} LPA, below the ${PROFILE.expectedLpaMin} LPA+ expectation.`);
    }
  }

  // Learning skills demanded as production
  for (const skill of matched.filter((m) => m.category === "learning")) {
    risks.push(`${skill.name}: in profile as learning, not production — prepare theory + project framing; do not claim production ownership.`);
  }
  if (gaps.length >= 3) {
    risks.push(`Gaps: ${gaps.length} JD keywords are outside the profile (${gaps.slice(0, 5).join(", ")}${gaps.length > 5 ? "…" : ""}).`);
  }
  if (risks.length === 0) risks.push("No major risk flags detected from the JD text. Verify notice period, location and salary band with the recruiter.");
  return risks;
}

function buildSections(jd, company, role, matched, gaps) {
  const prod = matched.filter((m) => m.category === "production").map((m) => m.name);
  const proj = matched.filter((m) => m.category === "project").map((m) => m.name);
  const learn = matched.filter((m) => m.category === "learning").map((m) => m.name);
  const top = [...prod, ...proj].slice(0, 6);
  const roleName = role || "Java Backend Developer";
  const companyName = company || "your organisation";

  const headline =
    `${roleName} | ${top.slice(0, 4).join(", ") || "Java, Spring Boot, Microservices"} | ` +
    `Maven, Git, Jenkins | ~${PROFILE.experienceYears} Years | Banking (TCS BaNCS)`;

  const summary =
    PROFILE.summaryBase +
    (prod.length ? ` Production strengths relevant to this role: ${prod.join(", ")}.` : "") +
    (proj.length ? ` Hands-on project experience: ${proj.join(", ")}.` : "") +
    (learn.length ? ` Currently deepening: ${learn.join(", ")}.` : "") +
    ` Based in Bengaluru; expected compensation ${PROFILE.expectedLpaMin} LPA+; notice period ${PROFILE.noticeNote} days.`;

  const skillsLine =
    `Production: ${prod.join(", ") || "Java, Spring Boot, Microservices, REST APIs, Hibernate, SQL"}` +
    (proj.length ? `\nProjects / hands-on: ${proj.join(", ")}` : "") +
    (learn.length ? `\nLearning: ${learn.join(", ")}` : "");

  const bulletPool = [
    ["Spring Boot", "Built and maintained Spring Boot microservices for enterprise banking workflows, exposing REST APIs consumed by internal channels."],
    ["Microservices", "Worked on microservices-based banking modules with clear service boundaries, API contracts and independent deployment via CI/CD."],
    ["Java", "Developed Java backend features for TCS BaNCS banking implementations across multiple countries, including trade-finance modules."],
    ["REST APIs", "Designed and integrated REST/SOAP APIs, handling validation, error responses, pagination and idempotent callbacks."],
    ["Hibernate", "Implemented persistence with Hibernate/JPA over Oracle/DB2, tuning queries and fixing N+1 and locking issues in production."],
    ["SQL", "Wrote and optimised SQL for banking data, investigating production data issues with logs and database analysis."],
    ["Production Support", "Handled production incidents end-to-end: log analysis, root-cause fixes, regression testing and release/deployment coordination."],
    ["Banking Domain", "Delivered banking enhancements with strict correctness needs — transaction integrity, reconciliation and auditability."],
    ["Jenkins", "Coordinated releases through Jenkins CI/CD, from build and regression to deployment and post-release verification."],
    ["Multithreading", "Addressed concurrency and race-condition issues in shared banking workflows using safe concurrent design."],
    ["Spring Security", "Built JWT-based authentication/authorisation in Spring Boot project work (NovaBank) with role-based access."],
    ["JWT", "Implemented stateless JWT auth with expiry and role checks in personal Spring Boot projects."],
    ["PostgreSQL", "Modelled PostgreSQL schemas for Spring Boot projects with JPA, indexes and transactional integrity."],
    ["Unit Testing", "Wrote JUnit/Mockito tests for service-layer logic, mocking interfaces to isolate business rules."]
  ];
  const bullets = bulletPool
    .filter(([skill]) => matched.some((m) => m.name === skill))
    .map(([, text]) => "• " + text);
  if (bullets.length < 4) {
    bullets.push(
      "• Coordinated a team of about six on enhancements, defect fixes and release activities; recognised with Star of the Month four times.",
      "• Modernising legacy Struts/SOAP banking flows toward Spring/REST using a Strangler Fig approach."
    );
  }

  const coverNote =
    `Hi ${companyName} team,\n\n` +
    `I am applying for the ${roleName} role. I have ~${PROFILE.experienceYears} years of Java backend experience at TCS on the BaNCS banking platform` +
    (prod.length ? `, with production work in ${prod.slice(0, 5).join(", ")}` : "") +
    `. My background in enterprise banking, production support and API/database troubleshooting maps well to this role.\n\n` +
    `I am based in Bengaluru, my notice period is ${PROFILE.noticeNote} days, and my expected compensation is ${PROFILE.expectedLpaMin} LPA+. ` +
    `I would welcome a discussion on how my experience fits your team.\n\nRegards,\n${PROFILE.name}`;

  const prep = matched.map((m) => `• ${m.name} (${m.category}): ${m.prep}`);
  if (gaps.length) prep.push(`• Gap topics to skim before screening: ${gaps.join(", ")} — know what they are and how they relate to your stack, without claiming experience.`);
  prep.push("• Project explanation: TCS BaNCS architecture, your modules, one production incident, one design trade-off (\"why not the simpler thing?\").");

  return [
    { title: "Headline (one-page ATS)", body: headline },
    { title: "Summary", body: summary },
    { title: "Skills line", body: skillsLine },
    { title: "Tailored bullets", body: bullets.slice(0, 8).join("\n") },
    { title: "Cover note", body: coverNote },
    { title: "Interview prep topics", body: prep.join("\n") }
  ];
}

function verdictFor(score) {
  if (score >= 80) return "Strong fit — apply with confidence.";
  if (score >= 65) return "Good fit — apply; prepare the gap topics.";
  if (score >= 50) return "Partial fit — apply selectively; expect screening on gaps.";
  if (score > 0) return "Weak fit on keywords — check if the JD text is complete.";
  return "No recognised keywords — paste a fuller JD.";
}

function render(result) {
  lastResult = result;
  $("resultsCard").hidden = false;
  $("scoreValue").textContent = String(result.score);
  $("scoreDial").style.setProperty("--p", String(result.score));
  $("verdict").textContent = verdictFor(result.score);
  const counts = { production: 0, project: 0, learning: 0 };
  result.matched.forEach((m) => { counts[m.category] += 1; });
  $("scoreMeta").textContent =
    `${result.role} at ${result.company} · ${result.matched.length} matched ` +
    `(${counts.production} production, ${counts.project} project, ${counts.learning} learning) · ${result.gaps.length} gaps`;

  $("matched").innerHTML = result.matched.length
    ? result.matched.map((m) => `<span class="chip ${m.category}">${escapeHtml(m.name)} <small>${m.category}</small></span>`).join("")
    : '<span class="muted">None recognised.</span>';
  $("gaps").innerHTML = result.gaps.length
    ? result.gaps.map((g) => `<span class="chip gap">${escapeHtml(g)}</span>`).join("")
    : '<span class="muted">No recognised gaps.</span>';
  $("risks").innerHTML = result.risks.map((r) => `<li>${escapeHtml(r)}</li>`).join("");

  $("sections").innerHTML = result.sections.map((s, i) => `
    <div class="section">
      <div class="section-head"><h3>${escapeHtml(s.title)}</h3>
      <button type="button" data-copy="${i}">Copy</button></div>
      <pre>${escapeHtml(s.body)}</pre>
    </div>`).join("");

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(result.sections[Number(btn.dataset.copy)].body, btn));
  });
  $("resultsCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    if (btn) { const old = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => { btn.textContent = old; }, 1500); }
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
    if (btn) btn.textContent = "Copied ✓";
  }
}

function fullText(result) {
  return [
    `Resume Tailor — ${result.role} at ${result.company}`,
    `Fit score: ${result.score}/100 — ${verdictFor(result.score)}`,
    `Matched: ${result.matched.map((m) => `${m.name} (${m.category})`).join(", ") || "none"}`,
    `Gaps: ${result.gaps.join(", ") || "none"}`,
    `Risk flags:\n${result.risks.map((r) => "- " + r).join("\n")}`,
    ...result.sections.map((s) => `\n## ${s.title}\n${s.body}`)
  ].join("\n");
}

function loadHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; }
  catch (e) { return []; }
}

function saveToHistory(result) {
  const history = loadHistory();
  history.unshift(result);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
  renderHistory();
}

function renderHistory() {
  const history = loadHistory();
  const box = $("history");
  if (!history.length) {
    box.innerHTML = '<p class="muted">No saved versions yet. Tailor your first JD above.</p>';
    return;
  }
  box.innerHTML = history.map((h) => `
    <div class="history-item">
      <div><strong>${escapeHtml(h.role)} · ${escapeHtml(h.company)}</strong>
      <small>${new Date(h.date).toLocaleString()} · Score ${h.score}/100 · ${h.matched.length} matched · ${h.gaps.length} gaps</small></div>
      <div class="actions" style="margin:0">
        <button type="button" data-load="${h.id}">Open</button>
        <button type="button" data-delete="${h.id}">Delete</button>
      </div>
    </div>`).join("");

  box.querySelectorAll("[data-load]").forEach((btn) => btn.addEventListener("click", () => {
    const item = loadHistory().find((h) => h.id === Number(btn.dataset.load));
    if (!item) return;
    $("company").value = item.company;
    $("role").value = item.role;
    $("jd").value = item.jd;
    render(item);
  }));
  box.querySelectorAll("[data-delete]").forEach((btn) => btn.addEventListener("click", () => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(loadHistory().filter((h) => h.id !== Number(btn.dataset.delete))));
    renderHistory();
  }));
}

function renderProfile() {
  const byCat = { production: [], project: [], learning: [] };
  SKILLS.forEach((s) => byCat[s.category].push(s.name));
  $("profileSummary").innerHTML =
    `<p><strong>Production:</strong> ${byCat.production.join(", ")}</p>` +
    `<p><strong>Projects / hands-on:</strong> ${byCat.project.join(", ")}</p>` +
    `<p><strong>Learning:</strong> ${byCat.learning.join(", ")}</p>` +
    `<p class="muted">${escapeHtml(PROFILE.summaryBase)} Expected ${PROFILE.expectedLpaMin} LPA+, ${PROFILE.location}, notice ${PROFILE.noticeNote} days.</p>`;
}


/* --- Unified Memory sync (optional, graceful fallback to built-in profile) --- */
function applyUnifiedMemories(memories) {
  const updates = [];
  const byKey = {};
  (memories || []).forEach((m) => { if (m && m.key) byKey[String(m.key).toLowerCase()] = String(m.value || ""); });
  const salaryText = byKey.expected_salary || byKey.target_salary || byKey.salary || "";
  const salary = salaryText.match(/(\d+(?:\.\d+)?)\s*lpa/i);
  if (salary) { PROFILE.expectedLpaMin = parseFloat(salary[1]); updates.push(`salary ${PROFILE.expectedLpaMin} LPA+`); }
  const noticeText = byKey.notice_period || byKey.notice || "";
  const noticeNums = [...noticeText.matchAll(/(\d+)/g)].map((m) => parseInt(m[1], 10)).filter((n) => n >= 7 && n <= 180);
  if (noticeNums.length) {
    PROFILE.noticeDays = Math.max(...noticeNums);
    PROFILE.noticeNote = noticeNums.length > 1
      ? `${PROFILE.noticeDays} days, negotiable ${Math.min(...noticeNums)}-${PROFILE.noticeDays}`
      : `${PROFILE.noticeDays} days`;
    updates.push(`notice ${PROFILE.noticeNote}`);
  }
  const locText = byKey.location || byKey.work_mode || "";
  const city = locText.match(/Bengaluru|Bangalore|Hyderabad|Chennai|Pune|Mumbai|Delhi/i);
  if (city) { PROFILE.location = city[0] === "Bangalore" ? "Bengaluru" : city[0]; updates.push(`location ${PROFILE.location}`); }
  const setCategory = (text, category) => {
    if (!text) return;
    const lower = text.toLowerCase();
    SKILLS.forEach((skill) => {
      if (skill.aliases.some((a) => lower.includes(a)) && skill.category !== category) {
        skill.category = category; updates.push(`${skill.name} → ${category}`);
      }
    });
  };
  setCategory(byKey.production_skills || "", "production");
  setCategory(byKey.learning_skills || "", "learning");
  return updates;
}

async function syncFromUnifiedMemory() {
  const status = $("syncStatus");
  const key = $("umApiKey").value.trim();
  if (!key) { status.textContent = "Paste your Unified Memory API key first (Render → unified-memory → Environment), or keep using the built-in profile."; return; }
  status.textContent = "Syncing from Unified Memory… (free tier may take ~30s to wake)";
  try {
    const res = await fetch(UM_URL + "/list", { headers: { "X-API-Key": key } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const updates = applyUnifiedMemories(data.memories || []);
    localStorage.setItem(UM_KEY_STORAGE, key);
    renderProfile();
    status.textContent = updates.length
      ? "Synced ✓ Updated: " + updates.join(", ") + ". Key saved only in this browser."
      : "Connected ✓ No profile fields changed (memories had no salary/notice/location/skills to apply).";
  } catch (e) {
    status.textContent = "Sync failed (" + e.message + ") — using built-in profile. Check the key, or the service may be waking up; try again in a minute.";
  }
}

const SAMPLE_JD = `Senior Java Backend Developer — Bengaluru (Hybrid)
We are hiring a Java Backend Developer with 4-6 years of experience to build Spring Boot microservices for a banking/payments platform.
Required: Java, Spring Boot, Microservices, REST APIs, Hibernate/JPA, SQL, Oracle or PostgreSQL, Kafka, Redis, Docker, Kubernetes, AWS, Spring Security, JWT, JUnit/Mockito, Maven, Git, Jenkins CI/CD.
You will design scalable distributed systems, handle production incidents, and work with product teams.
Notice period: 30 days preferred. Salary: 16-22 LPA.`;

function init() {
  renderProfile();
  renderHistory();
  try { $("umApiKey").value = localStorage.getItem(UM_KEY_STORAGE) || ""; } catch (e) {}
  $("syncBtn").addEventListener("click", syncFromUnifiedMemory);
  $("clearKeyBtn").addEventListener("click", () => {
    localStorage.removeItem(UM_KEY_STORAGE);
    $("umApiKey").value = "";
    $("syncStatus").textContent = "Key forgotten from this browser. Built-in profile values remain until reload.";
  });

  $("tailorBtn").addEventListener("click", () => {
    const jd = $("jd").value.trim();
    const error = $("error");
    if (jd.length < 120) {
      error.textContent = "Paste a fuller JD (at least ~120 characters) so keyword matching is meaningful.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const result = analyse(jd, $("company").value.trim(), $("role").value.trim());
    render(result);
    saveToHistory(result);
  });

  $("sampleBtn").addEventListener("click", () => {
    $("company").value = "Sample Fintech";
    $("role").value = "Senior Java Backend Developer";
    $("jd").value = SAMPLE_JD;
    $("error").hidden = true;
  });

  $("clearBtn").addEventListener("click", () => {
    $("company").value = ""; $("role").value = ""; $("jd").value = "";
    $("resultsCard").hidden = true; $("error").hidden = true; lastResult = null;
  });

  $("copyAllBtn").addEventListener("click", (e) => { if (lastResult) copyText(fullText(lastResult), e.currentTarget); });

  $("downloadBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const blob = new Blob([fullText(lastResult)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `resume-tailor-${lastResult.company.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  $("clearHistoryBtn").addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
  });
}

document.addEventListener("DOMContentLoaded", init);

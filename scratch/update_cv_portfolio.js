const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceExactCRLF(source, targetLF, replacementLF, label) {
  const targetClean = targetLF.replace(/\r\n/g, '\n');
  const pattern = targetClean.split('\n').map(escapeRegExp).join('\\r?\\n');
  const regex = new RegExp(pattern, 'g');
  const matches = source.match(regex);
  if (!matches || matches.length === 0) {
    // Diagnostic: find longest prefix of lines that match
    const tLines = targetClean.split('\n');
    for (let i = tLines.length; i > 0; i--) {
      const subPat = tLines.slice(0, i).map(escapeRegExp).join('\\r?\\n');
      if (new RegExp(subPat).test(source)) {
        throw new Error(`[${label}] Failed after line ${i}/${tLines.length}. First failing line:\n  ${tLines[i]}`);
      }
    }
    throw new Error(`[${label}] Even line 1 did not match:\n  ${tLines[0]}`);
  }
  if (matches.length !== 1) {
    throw new Error(`[${label}] Expected 1 match, found ${matches.length}`);
  }
  const replCRLF = replacementLF.replace(/\r?\n/g, '\r\n');
  console.log(`Replaced [${label}]`);
  return source.replace(regex, () => replCRLF);
}

// 1. Hero Summary + 4 Quick Stats
html = replaceExactCRLF(
  html,
  `            <p class="font-body-lg text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Senior .NET Fullstack Developer with <span class="text-on-surface font-semibold">7+ years of experience</span> building robust, scalable applications with <span class="text-primary font-medium">.NET, ReactJS, and SQL Server</span> across microservices and clean architecture. Proven ability to own features end-to-end — from stakeholder requirements to production — and to replace costly third-party SaaS with in-house solutions that cut real budget. Early adopter of <span class="text-primary font-semibold">AI-assisted engineering (Cursor, Claude)</span> to accelerate delivery while keeping full ownership of design, code review, and production quality. Security-aware, collaborative, and driven to deliver high-impact results aligned with business goals.
            </p>

            <!-- Action CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <a class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-sm shadow-md hover:bg-primary-container active:scale-95 transition-all" href="Nguyen-Phuc-Thinh-CV.pdf" download="Nguyen-Phuc-Thinh-CV.pdf">
                <span class="material-symbols-outlined text-[19px]">download</span>
                <span>Download Resume (PDF)</span>
              </a>
              <a class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-highest text-on-surface font-label-md text-sm hover:bg-surface-container-high active:scale-95 transition-all shadow-sm cursor-pointer" onclick="navigateTo('contact')">
                <span class="material-symbols-outlined text-[19px]">send</span>
                <span>Get in Touch</span>
              </a>
              <a class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-low text-primary font-label-md text-sm shadow-sm hover:bg-surface-container transition-all" href="https://www.linkedin.com/in/thinh-nguyen-it" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined text-[19px]">link</span>
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <!-- 4 Quick Stats -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-4 mt-2 bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container-high/40">
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-primary font-bold">7+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Years Industry Exp</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-tertiary font-bold">$15K+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Annual SaaS Savings</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-primary font-bold">1M+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Records Cloud Migrated</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-on-surface font-bold">99.8%</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">A11y &amp; Code Quality</span>
              </div>
            </div>`,
  `            <p class="font-body-lg text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Senior .NET Fullstack Developer with <span class="text-on-surface font-semibold">7+ years of experience</span> building web applications using <span class="text-primary font-medium">.NET, ReactJS, and SQL Server</span> across microservices and clean architecture. Owns features end-to-end from business requirements to production and replaces costly third-party SaaS with in-house solutions to cut costs. Uses <span class="text-primary font-semibold">AI-assisted engineering (Cursor, Claude)</span> to accelerate delivery while maintaining full ownership of system design, code review, security, and production quality.
            </p>

            <!-- Action CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <a class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-sm shadow-md hover:bg-primary-container active:scale-95 transition-all" href="Nguyen-Phuc-Thinh-CV.pdf" download="Nguyen-Phuc-Thinh-CV.pdf">
                <span class="material-symbols-outlined text-[19px]">download</span>
                <span>Download Resume (PDF)</span>
              </a>
              <a class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-highest text-on-surface font-label-md text-sm hover:bg-surface-container-high active:scale-95 transition-all shadow-sm cursor-pointer" onclick="navigateTo('contact')">
                <span class="material-symbols-outlined text-[19px]">send</span>
                <span>Get in Touch</span>
              </a>
              <a class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-low text-primary font-label-md text-sm shadow-sm hover:bg-surface-container transition-all" href="https://www.linkedin.com/in/thinh-nguyen-it" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined text-[19px]">link</span>
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <!-- 4 Quick Stats -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-4 mt-2 bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container-high/40">
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-primary font-bold">7+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Years Industry Exp</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-tertiary font-bold">~$25K</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Annual SaaS Savings</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-primary font-bold">1,000+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Global Employees Served</span>
              </div>
              <div class="flex flex-col">
                <span class="font-headline-md text-2xl sm:text-3xl text-on-surface font-bold">1M+</span>
                <span class="font-body-sm text-xs text-secondary mt-0.5">Records Cloud Migrated</span>
              </div>
            </div>`,
  'Hero Summary + Stats'
);

// 2. Key Technical Pillars (4 Bento Cards)
html = replaceExactCRLF(
  html,
  `          <div class="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
            <!-- Pillar 1: AI-Assisted & Full-Stack (7 Cols) -->
            <div class="md:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-11 h-11 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                  <span class="material-symbols-outlined text-[26px]">psychology</span>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">01 // Innovation & Delivery</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">AI-Assisted Engineering &amp; Modern Velocity</h3>
                </div>
                <p class="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Hands-on experience using <strong class="text-on-surface">Cursor and Claude</strong> daily to develop, refactor, and ship production applications — accelerating delivery velocity while retaining engineer-led design, rigorous code review, and high security standards. Replaced third-party platforms with custom solutions cutting real budget.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Cursor</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Claude</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Data Migrations</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Refactoring</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Prompt Engineering</span>
              </div>
            </div>

            <!-- Pillar 2: Backend & Cloud (5 Cols) -->
            <div class="md:col-span-5 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-12 h-12 rounded-2xl bg-[#512BD4] flex items-center justify-center text-white shadow-md shadow-[#512BD4]/25 ring-4 ring-[#512BD4]/10 shrink-0">
                  <svg class="w-7 h-7 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/>
                  </svg>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">02 // Enterprise Backend</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">.NET 7/8+, Microservices &amp; AKS</h3>
                </div>
                <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Proficient in C# and .NET 7/8+ building resilient RESTful APIs with Entity Framework, RabbitMQ event bus, Azure Service Bus, Azure Blob Storage, and AKS (Kubernetes) deployments.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#512BD4]/10 text-[#512BD4] dark:text-[#a182fc] font-code-sm text-xs font-semibold border border-[#512BD4]/20">
                  <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/></svg>
                  <span>.NET 8</span>
                </span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">C#</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">RabbitMQ</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">AKS</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Azure</span>
              </div>
            </div>

            <!-- Pillar 3: Frontend & Micro Frontends (5 Cols) -->
            <div class="md:col-span-5 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-12 h-12 rounded-2xl bg-[#20232A] flex items-center justify-center shadow-md shadow-[#61DAFB]/20 ring-4 ring-[#61DAFB]/10 shrink-0">
                  <svg class="w-8 h-8 text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
                    <g stroke="#61DAFB" stroke-width="1.1" fill="none">
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                  </svg>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">03 // Modern Client</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">React, Redux &amp; Micro Frontends</h3>
                </div>
                <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Decoupled frontend systems using React, TypeScript, Next.js, and Micro Frontend architecture. Experienced with UI libraries including Semantic UI, Ant Design (AntD), and Reactstrap with high accessibility (WCAG 2.1 AA).
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#61DAFB]/10 text-[#007da8] dark:text-[#61DAFB] font-code-sm text-xs font-semibold border border-[#61DAFB]/30">
                  <svg class="w-3.5 h-3.5 text-[#007da8] dark:text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
                    <g stroke="currentColor" stroke-width="1.2" fill="none">
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                  </svg>
                  <span>ReactJS</span>
                </span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">TypeScript</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Ant Design</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Micro Frontend</span>
              </div>
            </div>

            <!-- Pillar 4: Auth, Database & Integrations (7 Cols) -->
            <div class="md:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-11 h-11 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                  <span class="material-symbols-outlined text-[26px]">lock_reset</span>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">04 // Security & Data</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Keycloak SSO, SQL Server, PostgreSQL &amp; Elasticsearch</h3>
                </div>
                <p class="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Designed and implemented Keycloak SSO authentication and authorization flows end-to-end. Experienced with high-throughput database tuning in SQL Server, PostgreSQL, and Elasticsearch. Built enterprise integrations for BambooHR, Viettel vContract e-signatures, and CLM workflows.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Keycloak SSO</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">SQL Server</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">PostgreSQL</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Elasticsearch</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Power BI</span>
              </div>
            </div>
          </div>`,
  `          <div class="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
            <!-- Pillar 1: AI-Assisted & Full-Stack (7 Cols) -->
            <div class="md:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-11 h-11 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                  <span class="material-symbols-outlined text-[26px]">psychology</span>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">01 // Innovation & Delivery</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">AI-Assisted Engineering &amp; Product Ownership</h3>
                </div>
                <p class="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Uses <strong class="text-on-surface">Cursor and Claude</strong> daily for feature development, refactoring, and data migrations — accelerating delivery while maintaining full ownership of system design, engineer-led code review, security, and production quality. Replaced third-party platforms with in-house builds saving <strong class="text-on-surface">~$25K annually</strong>.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Cursor</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Claude</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">AI-assisted Development</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Refactoring</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface font-medium">Data Migrations</span>
              </div>
            </div>

            <!-- Pillar 2: Backend & Cloud (5 Cols) -->
            <div class="md:col-span-5 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-12 h-12 rounded-2xl bg-[#512BD4] flex items-center justify-center text-white shadow-md shadow-[#512BD4]/25 ring-4 ring-[#512BD4]/10 shrink-0">
                  <svg class="w-7 h-7 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/>
                  </svg>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">02 // Enterprise Backend</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">.NET 8, Microservices &amp; Cloud</h3>
                </div>
                <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Proficient in C#, .NET 8, .NET Core, and Java building scalable backends and REST APIs with Entity Framework, RabbitMQ, Azure Service Bus, Azure Blob Storage, Azure Functions, and AKS (Kubernetes).
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#512BD4]/10 text-[#512BD4] dark:text-[#a182fc] font-code-sm text-xs font-semibold border border-[#512BD4]/20">
                  <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/></svg>
                  <span>.NET 8</span>
                </span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">C#</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">.NET Core</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">RabbitMQ</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">AKS</span>
              </div>
            </div>

            <!-- Pillar 3: Frontend & Micro Frontends (5 Cols) -->
            <div class="md:col-span-5 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-12 h-12 rounded-2xl bg-[#20232A] flex items-center justify-center shadow-md shadow-[#61DAFB]/20 ring-4 ring-[#61DAFB]/10 shrink-0">
                  <svg class="w-8 h-8 text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
                    <g stroke="#61DAFB" stroke-width="1.1" fill="none">
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                  </svg>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">03 // Modern Client</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">React, TypeScript &amp; Micro Frontends</h3>
                </div>
                <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Decoupled frontend systems using React / ReactJS, TypeScript, JavaScript, Redux, HTML, CSS, SCSS / SASS, and Micro Frontend Architecture — styled with Ant Design (AntD), Semantic UI, and Reactstrap.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#61DAFB]/10 text-[#007da8] dark:text-[#61DAFB] font-code-sm text-xs font-semibold border border-[#61DAFB]/30">
                  <svg class="w-3.5 h-3.5 text-[#007da8] dark:text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
                    <g stroke="currentColor" stroke-width="1.2" fill="none">
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                  </svg>
                  <span>ReactJS</span>
                </span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">TypeScript</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Redux</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Ant Design</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Micro Frontend</span>
              </div>
            </div>

            <!-- Pillar 4: Auth, Database & Integrations (7 Cols) -->
            <div class="md:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div class="flex flex-col gap-3">
                <div class="w-11 h-11 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                  <span class="material-symbols-outlined text-[26px]">lock_reset</span>
                </div>
                <div>
                  <span class="font-label-sm text-xs text-secondary uppercase font-semibold">04 // Security & Data</span>
                  <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Keycloak SSO, SQL Server, PostgreSQL &amp; Elasticsearch</h3>
                </div>
                <p class="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Owned end-to-end design of Keycloak (SSO / OAuth) and JWT authorization flows serving 1,000+ global employees, hardening SignalR auth, fixing cache-key collisions, and mitigating ForwardedHeaders spoofing. Skilled in SQL Server, PostgreSQL, Redis, Elasticsearch, Power BI, and BambooHR ↔ Viettel vContract / Chamelio CLM integrations.
                </p>
              </div>
              <div class="flex flex-wrap gap-2 pt-4 mt-4 border-t border-surface-container-low">
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Keycloak (SSO)</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">JWT</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">SQL Server</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">PostgreSQL</span>
                <span class="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-code-sm text-on-surface">Elasticsearch</span>
              </div>
            </div>
          </div>`,
  'Technical Pillars Bento Grid'
);

// 3. Experience Top 4 Metrics
html = replaceExactCRLF(
  html,
  `        <!-- 4 Top Metrics -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-primary text-[24px]">bolt</span>
              <span class="font-code-sm text-xs text-primary font-semibold">2019 – Present</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">7+ Years</div>
              <div class="font-body-sm text-xs text-secondary">Fullstack Development</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-tertiary text-[24px]">savings</span>
              <span class="font-code-sm text-xs text-tertiary font-semibold">OPSWAT Connect</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">$15K / Year</div>
              <div class="font-body-sm text-xs text-secondary">Saved via In-House Solutions</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-primary text-[24px]">cloud_sync</span>
              <span class="font-code-sm text-xs text-primary font-semibold">Caspio → Azure SQL</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">1M+ Records</div>
              <div class="font-body-sm text-xs text-secondary">Zero-Loss Data Migration</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-tertiary text-[24px]">analytics</span>
              <span class="font-code-sm text-xs text-tertiary font-semibold">Auvenir &amp; Power BI</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">-30% Time</div>
              <div class="font-body-sm text-xs text-secondary">Audit Reporting Turnaround</div>
            </div>
          </div>
        </div>`,
  `        <!-- 4 Top Metrics -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-primary text-[24px]">bolt</span>
              <span class="font-code-sm text-xs text-primary font-semibold">2019 – Present</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">7+ Years</div>
              <div class="font-body-sm text-xs text-secondary">Fullstack Development</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-tertiary text-[24px]">savings</span>
              <span class="font-code-sm text-xs text-tertiary font-semibold">OPSWAT Connect</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">~$25K / Year</div>
              <div class="font-body-sm text-xs text-secondary">Saved via In-House Solutions</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-primary text-[24px]">groups</span>
              <span class="font-code-sm text-xs text-primary font-semibold">Keycloak SSO &amp; Chat</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">1,000+ Users</div>
              <div class="font-body-sm text-xs text-secondary">Global Employees Served</div>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-tertiary text-[24px]">cloud_sync</span>
              <span class="font-code-sm text-xs text-tertiary font-semibold">Caspio → Azure SQL</span>
            </div>
            <div class="mt-4">
              <div class="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">1M+ Records</div>
              <div class="font-body-sm text-xs text-secondary">Data &amp; Image Migration</div>
            </div>
          </div>
        </div>`,
  'Experience Top 4 Metrics'
);

// 4. OPSWAT Experience Content
html = replaceExactCRLF(
  html,
  `                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">savings</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Cost &amp; Platform Strategy:</strong> Replaced the external Kuberno platform with an in-house Connect application, delivering an estimated <strong>$15K in annual savings</strong> while gaining stronger control over data, security, and roadmap.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">lock</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Authentication (Owner):</strong> Designed and implemented Keycloak-based SSO and authorization flows end-to-end for Connect and the integrated in-app chat.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">account_balance</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Legal Entity Management (Solo):</strong> Single-handedly designed, built, and shipped the Legal Entities Management app, aligned with legal/business requirements.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">tv</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Wallboard &amp; Announcements (Solo):</strong> Built an internal wallboard platform — live streaming, content display on office TVs across global offices, and PowerPoint integration.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">hub</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Enterprise Integrations:</strong> Built BambooHR automation and BambooHR ↔ Viettel vContract contract sync (callback-driven, idempotent SyncLog with retry); contributed to LinkSquares → Chamelio CLM migration.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">security</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Security &amp; AI Engineering:</strong> Hardened authorization, SignalR auth, ForwardedHeaders spoofing mitigation; leveraged Cursor &amp; Claude for rapid AI-assisted development.
                      </p>
                    </div>
                  </div>

                  <!-- Tech stack pills -->
                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Keycloak (SSO)</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Micro Frontend</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Microservices</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">.NET</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">RabbitMQ</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">PostgreSQL</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Elasticsearch</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">AKS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Cursor &amp; Claude</span>
                  </div>`,
  `                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">savings</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Kuberno Replacement:</strong> Replaced the external Kuberno platform with an in-house Connect application, saving an estimated <strong>USD 15K annually</strong> while gaining direct control over data, security, and product roadmap.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">lock</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Keycloak SSO (Owner):</strong> Owned end-to-end design and implementation of Keycloak-based SSO and authorization flows for Connect and integrated in-app chat, serving <strong>1,000+ global employees</strong>.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">account_balance</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Legal Entities MVP (3 Weeks):</strong> Designed, built, and shipped the Legal Entities Management MVP end-to-end in <strong>3 weeks</strong> to replace Kuberno for local deployment, managing <strong>~16 legal entities</strong> with ongoing production maintenance.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">tv</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Wallboard &amp; Announcements (Solo):</strong> Built Connect's internal Announcements and wallboard platform solo (live streaming, Amazon reports, PowerPoint integration) for <strong>~30 office TVs across global offices</strong>, saving <strong>~USD 10K annually</strong>.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">travel_explore</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Core Connect Capabilities:</strong> Delivered <strong>Elasticsearch-backed global search</strong>, Custom Reports, the CSAT service, and Excel/SharePoint Production Release sync via DB import scripts.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">hub</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>HR &amp; CLM Integrations:</strong> Engineered BambooHR automation and callback-driven, idempotent <strong>BambooHR ↔ Viettel vContract sync</strong> (contract, signed documents, retryable SyncLog); contributed to LinkSquares → Chamelio CLM migration and Legal ticket views and export.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">security</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>Security Hardening:</strong> Enforced authorization controls, secured SignalR auth, fixed cache-key collisions, and mitigated ForwardedHeaders spoofing.
                      </p>
                    </div>
                    <div class="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low/50">
                      <span class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">smart_toy</span>
                      <p class="font-body-sm text-xs sm:text-sm text-on-surface">
                        <strong>AI-Assisted Engineering:</strong> Used <strong>Cursor and Claude</strong> daily for feature development, refactoring, and data migrations with engineer-led code review and security-aware practices.
                      </p>
                    </div>
                  </div>

                  <!-- Tech stack pills -->
                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Keycloak (SSO)</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Micro Frontend</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Microservices</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">.NET</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">RabbitMQ</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">PostgreSQL</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Elasticsearch</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Azure Blob Storage</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">AKS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-semibold">Cursor &amp; Claude</span>
                  </div>`,
  'OPSWAT Experience Contributions'
);

// 5. Auvenir, Logi Gear, Evizi, Fujinet Experience Content
html = replaceExactCRLF(
  html,
  `                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li>Led the migration from <strong class="text-on-surface">.NET 6 to .NET 8</strong>, ensuring a smooth transition and full compatibility across the application.</li>
                    <li>Collaborated with PO, BA, and Designers during Sprint Planning to align on features and product goals; provided technical recommendations supporting architectural decisions.</li>
                    <li>Wrote and managed stored procedures and views in SQL Server for <strong class="text-on-surface">Power BI integration</strong> (cutting reporting time by 30%).</li>
                    <li>Integrated PDFKit, DevExpress, and Spreadsheet components into ReactJS for dynamic audit report generation.</li>
                    <li>Managed CI/CD pipelines in Azure DevOps and monitored system health with Application Insights; restored large databases to fix production bugs.</li>
                    <li><strong class="text-on-surface">Additional Project: GL</strong> — All-in-one e-commerce platform with affiliate marketing (Size: 100+, Middle Fullstack Developer). Stack: .NET 8, ReactJS, REST API, Redis, PostgreSQL, Microservices, TypeScript.</li>
                  </ul>

                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">.NET 8</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">TypeScript</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">SQL Server</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Redis</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Microservices</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Power BI</span>
                  </div>`,
  `                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li>Partnered with PO, BA, and Designers in Sprint Planning to define feature scope and align delivery with product goals.</li>
                    <li>Evaluated and recommended technical approaches for complex features, supporting the team lead on architectural decisions.</li>
                    <li>Led the migration from <strong class="text-on-surface">.NET 6 to .NET 8</strong>, preserving full compatibility across the auditing application.</li>
                    <li>Authored and optimized SQL Server stored procedures and views for <strong class="text-on-surface">Power BI integration</strong>, improving report loading speed.</li>
                    <li>Deployed releases via preconfigured <strong class="text-on-surface">Azure DevOps CI/CD</strong> pipelines and traced production incidents with <strong class="text-on-surface">Azure Application Insights</strong>.</li>
                    <li>Restored <strong class="text-on-surface">1GB+ production databases</strong> to reproduce and resolve complex application bugs; mentored <strong class="text-on-surface">~6 new team members</strong> through technical onboarding.</li>
                    <li><strong class="text-on-surface">Additional Project: GL</strong> — An all-in-one e-commerce platform with affiliate marketing (Size: 100+, Middle Fullstack Developer). Stack: .NET 8, ReactJS, REST API, Redis, PostgreSQL, Microservices, TypeScript, SASS.</li>
                  </ul>

                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">.NET 6/8</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">REST API</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">SQL Server</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Redis</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Microservices</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">SCSS / SASS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure Service Bus</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure Storage</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure Functions</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">SharePoint Online</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Power BI</span>
                  </div>`,
  'Auvenir Experience Bullets'
);

html = replaceExactCRLF(
  html,
  `                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container-low pb-4">
                  <div>
                    <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Logi Gear Company</h3>
                    <p class="font-label-md text-base text-primary font-semibold mt-0.5">Junior Fullstack Developer / Sub-Lead</p>
                  </div>
                  <span class="font-code-sm text-xs sm:text-sm text-secondary bg-surface-container px-3 py-1 rounded-xl w-fit">
                    Mar 2021 – Mar 2022
                  </span>
                </div>

                <div class="mt-4 flex flex-col gap-3">
                  <p class="font-body-md text-sm sm:text-base text-on-surface-variant">
                    Led a project team of 4 members, mentoring junior developers and recommending appropriate technologies and solutions. Conducted code reviews and sprint breakdown.
                  </p>
                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li><strong class="text-on-surface">ACB Green:</strong> Asia Commercial Bank green-finance platform; optimized database structures and SQL queries to reduce response time by 40%.</li>
                    <li><strong class="text-on-surface">CDO:</strong> HR management tool handling employee records, payroll, attendance, and leave management with PostgreSQL and JWT.</li>
                  </ul>`,
  `                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container-low pb-4">
                  <div>
                    <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Logi Gear Company</h3>
                    <p class="font-label-md text-base text-primary font-semibold mt-0.5">Junior Fullstack Developer</p>
                  </div>
                  <span class="font-code-sm text-xs sm:text-sm text-secondary bg-surface-container px-3 py-1 rounded-xl w-fit">
                    Mar 2021 – Mar 2022
                  </span>
                </div>

                <div class="mt-4 flex flex-col gap-3">
                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li>Led a <strong class="text-on-surface">project team of 4</strong>, mentoring junior developers and recommending suitable technologies and solutions.</li>
                    <li>Decomposed tasks, conducted peer code reviews, and upheld code quality across releases.</li>
                    <li>Partnered with Product Owner and Business Analyst in Sprint Planning and contributed to database design and development.</li>
                    <li><strong class="text-on-surface">Projects:</strong> <strong class="text-on-surface">ACB Green</strong> (Asia Commercial Bank green-finance web project) and <strong class="text-on-surface">CDO</strong> (HR management tool).</li>
                  </ul>`,
  'Logi Gear Experience'
);

html = replaceExactCRLF(
  html,
  `                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li>Migrated <strong class="text-on-surface">1M+ records including medical imagery assets</strong> from Caspio to Azure SQL Server with 100% integrity.</li>
                    <li>Analyzed requirements and implemented technical tasks of moderate complexity with clean, maintainable code and unit test coverage.</li>
                  </ul>

                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">C#</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">.NET Core</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure Functions</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure SQL</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Caspio</span>
                  </div>`,
  `                  <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <li>Analyzed requirements and delivered maintainable code backed by unit tests across assigned feature tasks.</li>
                    <li>Migrated <strong class="text-on-surface">1M+ data and image records</strong> from the Caspio platform to <strong class="text-on-surface">Azure SQL Server</strong>.</li>
                  </ul>

                  <div class="flex flex-wrap gap-1.5 pt-3">
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">C#</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">.NET Core</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Entity Framework</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">ReactJS</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">SQL Server</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Azure Functions</span>
                    <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface">Caspio</span>
                  </div>`,
  'Evizi Experience'
);

html = replaceExactCRLF(
  html,
  `                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container-low pb-4">
                  <div>
                    <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Fujinet Systems</h3>
                    <p class="font-label-md text-base text-primary font-semibold mt-0.5">Fresher Web Developer</p>
                  </div>
                  <span class="font-code-sm text-xs sm:text-sm text-secondary bg-surface-container px-3 py-1 rounded-xl w-fit">
                    Jan 2019 – Mar 2020
                  </span>
                </div>

                <div class="mt-4 flex flex-col gap-3">
                  <p class="font-body-md text-sm sm:text-base text-on-surface-variant">
                    <strong class="text-on-surface">Projects: AutoShift, Shisankanri, ASS</strong> — Japanese enterprise business management solutions.
                  </p>
                  <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                    Learned company development workflows, followed strict Japanese code quality reviews, and built features using .NET and Entity Framework.
                  </p>`,
  `                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container-low pb-4">
                  <div>
                    <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Fujinet</h3>
                    <p class="font-label-md text-base text-primary font-semibold mt-0.5">Fresher Web Developer</p>
                  </div>
                  <span class="font-code-sm text-xs sm:text-sm text-secondary bg-surface-container px-3 py-1 rounded-xl w-fit">
                    Jan 2019 – Mar 2020
                  </span>
                </div>

                <div class="mt-4 flex flex-col gap-3">
                  <p class="font-body-md text-sm sm:text-base text-on-surface-variant">
                    <strong class="text-on-surface">Projects: AutoShift, Shisankanri, ASS</strong> — Enterprise web applications.
                  </p>
                  <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                    Built features, resolved bugs, and maintained systems under senior guidance while adopting company development workflows and stack.
                  </p>`,
  'Fujinet Experience'
);

// 6. Featured Projects Grid
html = replaceExactCRLF(
  html,
  `        <!-- Project Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          <!-- Project 1: OPSWAT Connect -->
          <div class="project-item enterprise cloud bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-label-sm text-xs font-bold">Active Enterprise Build</span>
                <span class="font-code-sm text-xs text-secondary">2025 – Present</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">OPSWAT Connect Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Centralized enterprise integration platform connecting multiple global business apps. Keycloak SSO auth, micro frontends, wallboard content display across global TVs, and BambooHR/vContract e-signature sync. Replaced external Kuberno platform saving $15K annually.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Keycloak SSO</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Micro Frontend</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">RabbitMQ</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">AKS</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">$15K Annual SaaS Saved</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 2: Auvenir -->
          <div class="project-item audit enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Audit &amp; Compliance</span>
                <span class="font-code-sm text-xs text-secondary">2022 – 2025</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Auvenir Audit Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Auditing platform for Deloitte, Audit NZ, and Ontario. Led migration from .NET 6 to .NET 8, wrote stored procedures and views in SQL Server for embedded Power BI analytics, integrated PDFKit &amp; DevExpress, managed Azure DevOps CI/CD.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET 8</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Power BI</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure Functions</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Team Size 250+ • High SLA</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 3: GL E-Commerce -->
          <div class="project-item enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Retail &amp; Affiliate</span>
                <span class="font-code-sm text-xs text-secondary">2022 – 2024</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">GL All-In-One Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                All-in-one e-commerce and affiliate marketing system (Team Size 100+). Built high-throughput REST APIs, Redis caching layers, PostgreSQL storage, and responsive ReactJS frontends.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET 8</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Redis</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">TypeScript</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Team Size 100+ • Redis Caching</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 4: ACB Green & CDO Platform -->
          <div class="project-item audit enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Banking &amp; HR</span>
                <span class="font-code-sm text-xs text-secondary">2021 – 2022</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">ACB Green &amp; CDO Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Asia Commercial Bank green-finance platform &amp; HR management solution. Led 4 developers, structured database queries with 40% latency reduction, implemented JWT authorization, payroll &amp; attendance management.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">JWT</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">-40% Response Latency</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 5: Healthcare Cloud Migration (Evizi) -->
          <div class="project-item cloud bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Healthcare Data Migration</span>
                <span class="font-code-sm text-xs text-secondary">2020 – 2021</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Avelino &amp; Reliantehs Cloud Migration</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Migrated 1M+ sensitive healthcare records and images from Caspio to Azure SQL Server with 100% data integrity and zero downtime. Developed serverless functions and clean C# REST microservices.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET Core</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure Functions</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure SQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Caspio</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">1,000,000+ Records Migrated</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 6: Academic Capstones -->
          <div class="project-item academic bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Undergraduate Systems</span>
                <span class="font-code-sm text-xs text-secondary">2018 – 2019</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Blockchain &amp; E-Commerce Research</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Foundational engineering systems built during university: Blockchain Personnel Management (immutable employee ledger on smart contracts), Laptop Shop e-commerce engine, and Car Rental booking platform.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Blockchain</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Solidity</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Web3.js</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Java / C#</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Nong Lam University Capstone</span>
              <span class="material-symbols-outlined text-primary text-[20px]">school</span>
            </div>
          </div>

        </div>`,
  `        <!-- Project Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          <!-- Project 1: OPSWAT Connect -->
          <div class="project-item enterprise cloud bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-label-sm text-xs font-bold">Active Enterprise Build</span>
                <span class="font-code-sm text-xs text-secondary">Jul 2025 – Present</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">OPSWAT Connect Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Internal enterprise platform integrating global business apps (Size: 6). Owned Keycloak SSO for 1,000+ employees, shipped Legal Entities MVP in 3 weeks (~16 legal entities) replacing Kuberno ($15K/yr saved), built solo wallboard for ~30 TVs (~$10K/yr saved), Elasticsearch search, CSAT, and BambooHR ↔ Viettel vContract sync.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Keycloak SSO</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Micro Frontend</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Elasticsearch</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">AKS</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">~$25K Annual SaaS Saved</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 2: Auvenir -->
          <div class="project-item audit enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Audit &amp; Compliance</span>
                <span class="font-code-sm text-xs text-secondary">Mar 2022 – Jun 2025</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Auvenir Audit Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Auditing systems for Deloitte, Audit NZ, and Ontario (Team Size: 250+). Led .NET 6 to .NET 8 migration preserving full compatibility, optimized SQL Server stored procedures/views for Power BI report loading speed, managed Azure DevOps CI/CD &amp; Application Insights, restored 1GB+ DBs, and mentored ~6 members.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET 6/8</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Power BI</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure Service Bus</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure Functions</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Team Size 250+ • .NET 6 → .NET 8</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 3: GL E-Commerce -->
          <div class="project-item enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">E-Commerce &amp; Affiliate</span>
                <span class="font-code-sm text-xs text-secondary">Additional Project</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">GL All-In-One Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                All-in-one e-commerce platform with affiliate marketing (Size: 100+, Middle Fullstack Developer). Built scalable microservices and REST APIs with Redis caching, PostgreSQL storage, and TypeScript/SASS ReactJS frontends.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET 8</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">REST API</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Redis</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">TypeScript</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SASS</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Team Size 100+ • Microservices</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 4: ACB Green & CDO Platform -->
          <div class="project-item audit enterprise bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Banking &amp; HR</span>
                <span class="font-code-sm text-xs text-secondary">Mar 2021 – Mar 2022</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">ACB Green &amp; CDO Platform</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Asia Commercial Bank green-finance web project &amp; CDO HR management tool at Logi Gear Company. Led a project team of 4, mentored junior developers, conducted peer code reviews, partnered with PO/BA in Sprint Planning, and contributed to SQL Server / PostgreSQL database design.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Entity Framework</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">ReactJS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">PostgreSQL</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">JWT</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Led Team of 4 • Peer Code Reviews</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 5: Healthcare Cloud Migration (Evizi) -->
          <div class="project-item cloud bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">Cloud Data Migration</span>
                <span class="font-code-sm text-xs text-secondary">Mar 2020 – Mar 2021</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Avelino &amp; Reliantehs Cloud Migration</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Migrated 1M+ data and image records from the Caspio platform to Azure SQL Server at Evizi Company. Analyzed requirements and delivered clean, maintainable C# / .NET Core code backed by unit tests.
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">C#</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET Core</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Entity Framework</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Azure Functions</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">Caspio</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">1M+ Data &amp; Image Records Migrated</span>
              <span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>

          <!-- Project 6: Academic Capstones -->
          <div class="project-item academic bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-surface-container-high/40 flex flex-col justify-between hover:shadow-md transition-all">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-surface-container font-label-sm text-xs text-primary font-semibold">IT Labs &amp; Capstones</span>
                <span class="font-code-sm text-xs text-secondary">2015 – 2019</span>
              </div>
              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Software &amp; Information Systems Labs</h3>
              <p class="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                Real-world software development, database, networking, and cybersecurity coursework and internships at Nong Lam HCM University (Information Technology major), alongside foundational .NET web builds (AutoShift, Shisankanri, ASS).
              </p>
              <div class="flex flex-wrap gap-1.5 pt-2">
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">C# / Java</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">.NET</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">HTML / CSS / JS</span>
                <span class="px-2 py-0.5 rounded bg-surface-container font-code-sm text-xs text-on-surface">SQL Server</span>
              </div>
            </div>
            <div class="pt-6 mt-4 border-t border-surface-container-low flex items-center justify-between">
              <span class="font-code-sm text-xs text-primary font-semibold">Nong Lam HCM University • IT</span>
              <span class="material-symbols-outlined text-primary text-[20px]">school</span>
            </div>
          </div>

        </div>`,
  'Featured Projects Grid'
);

// 7. Skills Bento Grid (exact match to 6 categories in New CV Page 2)
html = replaceExactCRLF(
  html,
  `        <!-- Skills Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          
          <!-- Skill Card 1: AI-Assisted -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">smart_toy</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">AI-Assisted Engineering</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Hands-on daily experience using AI tools to accelerate development velocity while upholding production standards through manual code review.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Cursor</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Claude</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Prompt Engineering</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Code Refactoring</span>
            </div>
          </div>

          <!-- Skill Card 2: Backend -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-11 h-11 rounded-2xl bg-[#512BD4] flex items-center justify-center text-white mb-3 shadow-sm shadow-[#512BD4]/20 ring-4 ring-[#512BD4]/10">
                <svg class="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/>
                </svg>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Backend &amp; Microservices</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Proficient in C# and .NET 7/8+ for building scalable, clean architecture backends and RESTful APIs with Entity Framework.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#512BD4]/10 text-[#512BD4] dark:text-[#a182fc] font-code-sm text-xs font-semibold">
                <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/></svg>
                <span>.NET 7 / 8+</span>
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">C#</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Entity Framework</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">RESTful APIs</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Clean Architecture</span>
            </div>
          </div>

          <!-- Skill Card 3: Frontend -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-11 h-11 rounded-2xl bg-[#20232A] flex items-center justify-center mb-3 shadow-sm shadow-[#61DAFB]/20 ring-4 ring-[#61DAFB]/10">
                <svg class="w-7 h-7 text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
                  <g stroke="#61DAFB" stroke-width="1.1" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Frontend &amp; Micro Frontends</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                React, Redux, HTML, SCSS, and vanilla JavaScript, including decoupled Micro Frontend architecture and WCAG accessibility.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#61DAFB]/10 text-[#007da8] dark:text-[#61DAFB] font-code-sm text-xs font-semibold">
                <svg class="w-3.5 h-3.5 text-[#007da8] dark:text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
                  <g stroke="currentColor" stroke-width="1.2" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
                <span>ReactJS</span>
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Redux</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">TypeScript</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Micro Frontend</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SCSS</span>
            </div>
          </div>

          <!-- Skill Card 4: UI Libraries -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">palette</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">UI Libraries &amp; Design Systems</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Deep expertise across modern component systems, design systems, and rapid responsive styling frameworks.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Semantic UI</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Ant Design (AntD)</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Reactstrap</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Tailwind CSS</span>
            </div>
          </div>

          <!-- Skill Card 5: Databases & Search -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">database</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Database &amp; Search</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Complex query optimization, indexing, stored procedures, full-text search, and caching strategies.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SQL Server</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">PostgreSQL</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Elasticsearch</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Redis</span>
            </div>
          </div>

          <!-- Skill Card 6: Cloud, Auth & Integrations -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container mb-3">
                <span class="material-symbols-outlined text-[22px]">cloud_queue</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Cloud, Auth &amp; Messaging</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Enterprise messaging, SSO authentication, and third-party SaaS integrations for mission-critical platforms.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Keycloak SSO</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">RabbitMQ</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure Service Bus</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">AKS (Kubernetes)</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Power BI</span>
            </div>
          </div>

        </div>`,
  `        <!-- Skills Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          
          <!-- Skill Card 1: Backend -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-11 h-11 rounded-2xl bg-[#512BD4] flex items-center justify-center text-white mb-3 shadow-sm shadow-[#512BD4]/20 ring-4 ring-[#512BD4]/10">
                <svg class="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/>
                </svg>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Backend &amp; APIs</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Building clean-architecture enterprise backends, microservices, and RESTful APIs with .NET 8 and Entity Framework.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#512BD4]/10 text-[#512BD4] dark:text-[#a182fc] font-code-sm text-xs font-semibold">
                <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 8.784v6.432c0 .604-.492 1.096-1.096 1.096H1.096A1.096 1.096 0 0 1 0 15.216V8.784c0-.604.492-1.096 1.096-1.096h21.808c.604 0 1.096.492 1.096 1.096zM1.984 14.168h2.08v-3.952h-2.08zm4.4 0h1.888l2.672-3.136v3.136h2.032V9.832h-1.92L8.4 12.936V9.832H6.384zm8.976 0h4.288v-1.12h-2.256V9.832h-2.032zm6.656 0h2.032V9.832h-2.032z"/></svg>
                <span>.NET 8</span>
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">C#</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">.NET Core</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Entity Framework</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">REST API</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Java</span>
            </div>
          </div>

          <!-- Skill Card 2: Frontend & UI -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-11 h-11 rounded-2xl bg-[#20232A] flex items-center justify-center mb-3 shadow-sm shadow-[#61DAFB]/20 ring-4 ring-[#61DAFB]/10">
                <svg class="w-7 h-7 text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
                  <g stroke="#61DAFB" stroke-width="1.1" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Frontend &amp; UI Systems</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Responsive, decoupled web interfaces across Micro Frontend Architecture and enterprise React component libraries.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#61DAFB]/10 text-[#007da8] dark:text-[#61DAFB] font-code-sm text-xs font-semibold">
                <svg class="w-3.5 h-3.5 text-[#007da8] dark:text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
                  <g stroke="currentColor" stroke-width="1.2" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
                <span>React / ReactJS</span>
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">TypeScript</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">JavaScript</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Redux</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">HTML / CSS</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SCSS / SASS</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Micro Frontend Architecture</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Ant Design (AntD)</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Semantic UI</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Reactstrap</span>
            </div>
          </div>

          <!-- Skill Card 3: Auth & Security -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">security</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Auth &amp; Security</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                End-to-end SSO/OAuth authentication flows serving 1,000+ global users, SignalR auth hardening, and cache-key / ForwardedHeaders protection.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Keycloak (SSO / OAuth)</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">JWT</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SignalR Auth</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Authorization Controls</span>
            </div>
          </div>

          <!-- Skill Card 4: Databases & Search -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">database</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Databases &amp; Search</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Relational schema design, SQL Server stored procedure &amp; Power BI query tuning, distributed Redis caching, and Elasticsearch global search.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SQL Server</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">PostgreSQL</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Redis</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Elasticsearch</span>
            </div>
          </div>

          <!-- Skill Card 5: Cloud & DevOps -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container mb-3">
                <span class="material-symbols-outlined text-[22px]">cloud_queue</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Cloud &amp; DevOps</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Azure serverless and storage services, AKS container orchestration, asynchronous messaging, CI/CD release pipelines, and observability.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure Blob Storage</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure Service Bus</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure Functions</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure DevOps</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Azure Application Insights</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">AKS (Kubernetes)</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">RabbitMQ</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">SharePoint Online</span>
            </div>
          </div>

          <!-- Skill Card 6: Practices, AI & Tools -->
          <div class="p-6 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/40 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-3">
                <span class="material-symbols-outlined text-[22px]">smart_toy</span>
              </div>
              <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">Practices, BI &amp; AI Tools</h3>
              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Microservices architecture, Agile Scrum delivery, Power BI analytics, and AI-assisted development backed by rigorous code review.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-surface-container-low">
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Microservices Architecture</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Agile Scrum</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Power BI</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Git</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">GitLab</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Jira</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Cursor</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">Claude</span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-xs font-code-sm text-on-surface font-medium">AI-assisted Development</span>
            </div>
          </div>

        </div>`,
  'Skills Bento Grid'
);

// 8. Education bullets & Contact Resume Card & Profile Snippet
html = replaceExactCRLF(
  html,
  `              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Nong Lam HCM University</h3>
              <p class="font-label-md text-base text-primary font-semibold">Bachelor of Engineering in Information Technology</p>
              <p class="font-body-md text-sm text-secondary mt-1">Ho Chi Minh City, Vietnam • Class of 2015 – 2019</p>
              <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant mt-4 space-y-2">
                <li>Comprehensive training in software development, information systems, databases, networking, and cybersecurity.</li>
                <li>Hands-on with C#, Java, .NET, HTML, CSS, JavaScript, and SQL Server through practical labs, real-world projects, and internships.</li>
                <li>Completed capstone project on decentralized personnel management with blockchain smart contracts.</li>
              </ul>`,
  `              <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">Nong Lam HCM University</h3>
              <p class="font-label-md text-base text-primary font-semibold">Major: Information Technology</p>
              <p class="font-body-md text-sm text-secondary mt-1">Ho Chi Minh City, Vietnam • 2015 – 2019</p>
              <ul class="list-disc list-outside pl-5 font-body-sm text-xs sm:text-sm text-on-surface-variant mt-4 space-y-2">
                <li>Comprehensive training in software development, information systems, databases, networking, and cybersecurity.</li>
                <li>Hands-on with C#, Java, .NET, HTML, CSS, JavaScript, and SQL Server through labs, real-world projects, and internships.</li>
              </ul>`,
  'Education Section'
);

html = replaceExactCRLF(
  html,
  `              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                Updated July 2025 with OPSWAT, Auvenir, and full technical competencies.
              </p>`,
  `              <p class="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                Updated with OPSWAT Connect Platform, Auvenir, AI-assisted engineering (Cursor, Claude), and full technical skills matrix.
              </p>`,
  'Contact Resume Card Description'
);

html = replaceExactCRLF(
  html,
  `  "experience": "7+ Years",
  "primary_stack": [".NET 8", "C#", "ReactJS", "SQL Server", "Microservices"],
  "ai_assisted": ["Cursor", "Claude"],`,
  `  "experience": "7+ Years",
  "primary_stack": [".NET 8", "C#", "ReactJS", "SQL Server", "PostgreSQL", "Keycloak SSO", "AKS"],
  "ai_assisted": ["Cursor", "Claude"],`,
  'thinh-profile.json Snippet'
);

html = replaceExactCRLF(
  html,
  `"experience": "7+ Years",\\n  "primary_stack": [".NET 8", "C#", "ReactJS", "SQL Server", "Microservices"],\\n  "ai_assisted"`,
  `"experience": "7+ Years",\\n  "primary_stack": [".NET 8", "C#", "ReactJS", "SQL Server", "PostgreSQL", "Keycloak SSO", "AKS"],\\n  "ai_assisted"`,
  'copySnippet() JS'
);

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Successfully updated index.html! New size:', html.length);

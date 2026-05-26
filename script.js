document.documentElement.classList.add("js");

const portfolioData = {
  hero: {
    eyebrow: "Targeting Tech Manager, Scrum Master, and governed fintech platform roles in Toronto and across Ontario",
    title: "Scrum-led technical delivery for complex financial platforms.",
    lead:
      "Sukhpreet brings 9+ years across enterprise banking systems, delivery leadership, and cloud-hosted release support. He is especially strong where teams need backlog clarity, stakeholder coordination, sprint discipline, and hands-on technical judgment in regulated environments.",
    portrait: {
      src: "assets/images/sukhpreet-portrait.jpeg",
      alt: "Portrait of Sukhpreet Singh Bhambra",
      caption: "Technical Delivery Lead | Scrum Master | FinTech Platform Professional"
    },
    ctas: [
      { className: "button button-primary", href: "#experience", label: "Explore Experience" },
      { className: "button button-secondary", href: "#projects", label: "See Credit Pulse" },
      { className: "button button-ghost", href: "resume.html", label: "Open Targeted Resume" }
    ],
    quickFacts: [
      "Kitchener, Ontario",
      "9+ years in banking technology",
      "10+ member delivery governance",
      "Scrum Master on award-winning fintech capstone"
    ],
    roleRotatorLabel: "Current best-fit lens",
    panelLabel: "Candidate Snapshot",
    panelTitle: "Built for change-heavy product environments where delivery governance matters.",
    panelBody:
      "From lending workflows and release readiness to cross-team planning and issue escalation, Sukhpreet combines delivery ownership with the technical depth needed to keep financial platforms moving.",
    metrics: [
      { count: 9, display: "9+", label: "Years in software and banking technology" },
      { count: 10, display: "10+", label: "Team members coordinated in delivery leadership" },
      { count: 1, display: "1st", label: "Place at the ACSIT Capstone Showcase" },
      { count: 50, display: "50+", label: "Classrooms and labs supported in Canadian campus operations" }
    ],
    targetRoles: [
      "Technical Delivery Manager",
      "Scrum Master",
      "Technical Manager",
      "FinTech Platform Lead",
      "Agile Delivery Lead",
      "Technical Lead"
    ]
  },
  strengths: [
    {
      kicker: "Scrum-led execution",
      title: "Product Owner and Scrum Master experience backed by backlog shaping, sprint ownership, and delivery coordination."
    },
    {
      kicker: "Governed fintech work",
      title: "Lending-domain depth, BRD translation, RCA, and release readiness for cloud-hosted banking platforms."
    },
    {
      kicker: "Technical credibility",
      title: "Hands-on Java, Spring Boot, SQL, cloud support, and calm cross-team problem solving under pressure."
    }
  ],
  about: {
    story: [
      "Sukhpreet's strongest fit in this version of the portfolio is Scrum-led technical delivery for financial platforms. Across 9+ years in enterprise banking and recent Canadian full-stack work, he has repeatedly operated where stakeholder expectations, delivery pressure, and production reliability all matter at the same time.",
      "He brings the mix this kind of role needs: leadership credibility from coordinating developers and change requests, fintech context from lending platforms and credit workflows, and enough hands-on engineering depth to partner effectively with architects, developers, QA, and support teams."
    ],
    focus: [
      {
        number: "01",
        title: "Scrum and delivery ownership",
        body:
          "Led Credit Pulse as Product Owner and Scrum Master, and in enterprise roles coordinated planning, reviews, issue resolution, and release readiness for multi-person delivery teams."
      },
      {
        number: "02",
        title: "Governed financial-platform experience",
        body:
          "Worked on business-critical lending platforms with strong change-control discipline, BRD analysis, stakeholder communication, RCA, UAT support, and production issue coordination."
      },
      {
        number: "03",
        title: "Technical-manager mindset",
        body:
          "Combines hands-on Java, SQL, API, and cloud exposure with the communication and prioritization needed to unblock teams and keep delivery predictable."
      }
    ]
  },
  roleViews: [
    {
      id: "scrum",
      label: "Scrum & Delivery",
      title: "Best when the team needs a Scrum-minded technical manager who can turn complex work into executable delivery.",
      summary:
        "This lens highlights Sukhpreet's ability to translate business needs into manageable work, keep delivery moving through structured ceremonies, and give stakeholders confidence in scope, status, and outcomes.",
      bullets: [
        "Led Credit Pulse as Product Owner and Scrum Master, converting lending-domain needs into functional increments and team-aligned execution.",
        "Coordinated planning, reviews, issue escalation, and release readiness across enterprise banking delivery teams.",
        "Strong fit for roles that need sprint discipline, backlog clarity, stakeholder alignment, and predictable delivery."
      ],
      bestFit: ["Technical Delivery Manager", "Scrum Master", "Technical Manager", "Agile Delivery Lead"],
      signal:
        "This is the strongest lens for employers that expect Agile leadership plus enough technical judgment to remove delivery blockers quickly."
    },
    {
      id: "platform",
      label: "Governed Platforms",
      title: "Best when the team works on financial systems where coordination, change control, and business context are non-negotiable.",
      summary:
        "This view centers on regulated-domain strength: enterprise lending workflows, client requirements, UAT and production coordination, and delivery governance across multiple stakeholders.",
      bullets: [
        "Hands-on with FinnOne Neo CAS/LMS, loan origination, credit assessment, and cloud-hosted banking environments.",
        "Strong in BRD analysis, scoped delivery plans, defect triage, RCA, SQL validation, and release readiness.",
        "Useful for governance-heavy modernization programs because the foundation is already structured, cross-functional, and risk-aware."
      ],
      bestFit: ["FinTech Platform Lead", "Technical Manager", "Product Delivery Lead", "Release Manager"],
      signal:
        "This lens is strongest for financial-platform teams that need delivery ownership with real domain familiarity."
    },
    {
      id: "technical",
      label: "Technical Leadership",
      title: "Best when the team wants leadership that can still go deep enough to earn engineering trust.",
      summary:
        "This view focuses on the hands-on side of the profile: backend delivery, code reviews, debugging, SQL tuning, cloud release support, and the ability to partner credibly with engineering teams.",
      bullets: [
        "Led 5 to 10 member teams and later owned governance for a 10+ member delivery group without losing touch with implementation detail.",
        "Comfortable in Java, Spring Boot, REST APIs, SQL, PL/SQL, code review, debugging, and production support coordination.",
        "Can bridge architects, developers, QA, support teams, and stakeholders because the technical foundation is strong."
      ],
      bestFit: ["Technical Lead", "Senior Software Engineer", "Backend Lead", "FinTech Delivery Lead"],
      signal:
        "This is a strong lens for teams that want leadership without losing hands-on engineering credibility."
    }
  ],
  experience: [
    {
      date: "Sep 2025 - Apr 2026",
      badge: "Canadian Experience",
      title: "Information Technology Field Technician",
      company: "Conestoga College, Kitchener, ON",
      items: [
        "Performed readiness checks across 50+ classrooms and labs to keep instruction running smoothly.",
        "Resolved 10+ hardware, software, networking, printer, projector, and A/V issues per day.",
        "Reimaged and configured desktop and lab systems, including OS setup, driver updates, and secure wiping.",
        "Handled incident documentation and SLA-oriented service requests through ITSM workflows."
      ]
    },
    {
      date: "Apr 2024 - Dec 2024",
      badge: "Leadership",
      title: "Senior Technical Lead",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Led Java and Spring Boot delivery for FinnOne Neo CAS and LMS across AWS and Oracle Cloud UAT and production environments.",
        "Owned governance for a 10+ member change request delivery team covering planning, development, review, testing, patching, and implementation.",
        "Translated client requirements and BRDs into feasible technical solutions, process notes, and scoped delivery plans.",
        "Drove RCA for critical issues and improved stability through code optimization, SQL tuning, and cross-team coordination."
      ]
    },
    {
      date: "Apr 2019 - Mar 2024",
      badge: "Core Engineering",
      title: "Technical Lead / Senior Software Engineer",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Progressed into leadership while delivering Java-based banking enhancements using Spring, Hibernate, REST APIs, JDBC, SQL, and PL/SQL.",
        "Led 5 to 10 member teams in task planning, code reviews, debugging, log analysis, SQL validation, and UAT and production deployment support.",
        "Supported complex business workflows for enterprise lending systems where correctness, reliability, and change control were essential."
      ]
    },
    {
      date: "Jan 2015 - Mar 2019",
      badge: "Career Foundation",
      title: "Software Engineer / Associate Software Engineer / Internship Trainee",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Grew from trainee to engineer while developing, modifying, testing, and documenting Java components.",
        "Supported change requests, bug investigation, and maintenance work for enterprise banking applications.",
        "Built the discipline in coding, debugging, quality checks, and documentation that shaped later leadership roles."
      ]
    }
  ],
  project: {
    labels: ["Product Owner", "Scrum Master", "Frontend / Backend Developer"],
    title: "Credit Pulse - Digital Loan Origination & Credit Assessment Platform",
    summary:
      "Built as a Conestoga College capstone, Credit Pulse translates lending-domain knowledge into a modern full-stack platform. Sukhpreet served as Product Owner and Scrum Master while helping deliver borrower onboarding, credit assessment, admin review, and decision-support workflows.",
    phases: [
      {
        title: "Challenge",
        body:
          "Create a fintech platform that mirrors real lending workflows while keeping scope manageable for an academic sprint environment."
      },
      {
        title: "Agile leadership",
        body:
          "Set direction as Product Owner and Scrum Master, broke requirements into increments, aligned the team around outcomes, and contributed to frontend and backend implementation using Next.js, React, NestJS, PostgreSQL, MongoDB, and Tailwind CSS."
      },
      {
        title: "Outcome",
        body:
          "Won First Place at the ACSIT Capstone Showcase 2026, validating both the product concept and the quality of execution."
      }
    ],
    stack: ["Next.js", "React", "NestJS", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    sideHighlights: [
      {
        title: "Backlog ownership",
        body: "Helped convert lending and review needs into practical increments the team could ship and demo clearly."
      },
      {
        title: "Lending-domain translation",
        body: "Used prior banking experience to shape workflows around realistic borrower and reviewer expectations."
      },
      {
        title: "Cross-functional execution",
        body: "Balanced leadership responsibilities with hands-on frontend and backend contribution during delivery."
      },
      {
        title: "Showcase-ready delivery",
        body: "Balanced technical depth with polished presentation, resulting in a first-place finish."
      }
    ]
  },
  skills: [
    {
      title: "Agile, Leadership & Delivery",
      tags: ["Scrum Master", "Product Owner Collaboration", "Sprint Planning", "Backlog Translation", "Stakeholder Communication", "Release Readiness", "RCA", "JIRA"]
    },
    {
      title: "Financial Platform & Backend Engineering",
      tags: ["Java", "Spring Boot", "Spring Framework", "Hibernate", "JDBC", "REST APIs", "SQL", "PL/SQL"]
    },
    {
      title: "Cloud, Data & Operations",
      tags: ["Oracle", "PostgreSQL", "MongoDB", "AWS", "Oracle Cloud", "UAT Support", "Production Deployments", "Incident Coordination"]
    },
    {
      title: "Business & Platform Context",
      tags: ["FinnOne Neo CAS/LMS", "Digital Lending", "Credit Assessment", "BRD Analysis", "Change Control", "Cross-Team Coordination", "Technical Documentation"]
    }
  ],
  contributions: [
    {
      title: "Best fit for teams that need",
      body: "A Scrum-minded technical lead who can translate business requests into sprint-ready work and delivery visibility."
    },
    {
      title: "Especially valuable in",
      body: "Financial-platform and cloud-hosted environments where release readiness, RCA, and cross-team coordination matter."
    },
    {
      title: "Why the profile stands out",
      body: "It combines enterprise lending depth, Canadian project leadership, and hands-on engineering credibility in one portfolio."
    }
  ],
  education: [
    {
      title: "Post Graduate Ontario Certificate in Web Development",
      meta: "Conestoga College, Kitchener, ON | Jan 2025 - Apr 2026",
      body:
        "Graduated with high distinction, earned a 3.9 / 4.0 CGPA, and built a first-place capstone project in fintech product development."
    },
    {
      title: "WES Verified Advanced Credentials",
      meta: "MCA, PGDCA, BCA",
      body:
        "Verified international credentials equivalent to a Canadian master's degree, postgraduate diploma, and four-year bachelor's degree."
    },
    {
      title: "Awards & Certifications",
      meta: "Technical credibility backed by outcomes",
      body:
        "First Place at the ACSIT Capstone Showcase, SQL Basic and Intermediate certifications from HackerRank, performance recognitions at Nucleus Software, and IELTS Academic overall score of 8.0."
    }
  ],
  community: {
    title: "Community and campus involvement",
    body:
      "IT Club member, Orientation Volunteer, P4E Job Fair volunteer, Student Experience mentor, and Snack and Chat volunteer at Conestoga College. These experiences reinforce teamwork, communication, and community engagement alongside technical work."
  },
  contact: {
    title: "Ready for Tech Manager, Scrum Master, and fintech platform leadership roles in Toronto and across Ontario.",
    body:
      "Especially relevant for hybrid teams that need Agile delivery leadership, stakeholder coordination, and hands-on technical judgment for governed platforms and enterprise change programs. Reach out by email, phone, LinkedIn, or GitHub.",
    contactLinks: [
      { href: "mailto:sukhpreet1616@gmail.com", label: "sukhpreet1616@gmail.com" },
      { href: "tel:+14373228445", label: "+1 (437) 322-8445" },
      {
        href: "https://www.linkedin.com/in/sukhpreet-singh-bhambra",
        label: "LinkedIn",
        external: true
      },
      { href: "https://github.com/sukhpreet-singh-bhambra", label: "GitHub", external: true }
    ],
    resourceLinks: [
      { href: "resume.html", label: "View Resume Page" },
      { href: "resume.html", label: "Print / Save Resume PDF" }
    ]
  }
};

const renderLink = (item) => {
  const className = item.className ? ` class="${item.className}"` : "";
  const download = item.download ? " download" : "";
  const target = item.external ? ' target="_blank" rel="noreferrer"' : "";
  return `<a${className} href="${item.href}"${download}${target}>${item.label}</a>`;
};

const renderPills = (items) => items.map((item) => `<span>${item}</span>`).join("");

const renderPortfolio = () => {
  const heroCopy = document.querySelector('[data-render="hero-copy"]');
  const heroPanel = document.querySelector('[data-render="hero-panel"]');
  const strengthCards = document.querySelector('[data-render="strength-cards"]');
  const aboutStory = document.querySelector('[data-render="about-story"]');
  const aboutFocus = document.querySelector('[data-render="about-focus"]');
  const experience = document.querySelector('[data-render="experience"]');
  const project = document.querySelector('[data-render="project"]');
  const skills = document.querySelector('[data-render="skills"]');
  const contributions = document.querySelector('[data-render="contributions"]');
  const education = document.querySelector('[data-render="education"]');
  const community = document.querySelector('[data-render="community"]');
  const contact = document.querySelector('[data-render="contact"]');

  if (!heroCopy) {
    return;
  }

  heroCopy.innerHTML = `
    <p class="eyebrow">${portfolioData.hero.eyebrow}</p>
    <h1>${portfolioData.hero.title}</h1>
    <p class="lead">${portfolioData.hero.lead}</p>
    <div class="hero-rotator">
      <span class="hero-rotator-label">${portfolioData.hero.roleRotatorLabel}</span>
      <strong data-role-rotator>${portfolioData.hero.targetRoles[0]}</strong>
    </div>
    <div class="hero-ctas">
      ${portfolioData.hero.ctas.map(renderLink).join("")}
    </div>
    <ul class="quick-facts" aria-label="Quick facts">
      ${portfolioData.hero.quickFacts.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;

  heroPanel.innerHTML = `
    <figure class="hero-portrait-card">
      <img class="hero-portrait-image" src="${portfolioData.hero.portrait.src}" alt="${portfolioData.hero.portrait.alt}" />
      <figcaption>${portfolioData.hero.portrait.caption}</figcaption>
    </figure>
    <div class="panel-top">
      <span class="panel-label">${portfolioData.hero.panelLabel}</span>
      <div class="monogram" aria-hidden="true">SSB</div>
      <h2>${portfolioData.hero.panelTitle}</h2>
      <p>${portfolioData.hero.panelBody}</p>
    </div>
    <div class="mini-metrics">
      ${portfolioData.hero.metrics
        .map(
          (item) => `
            <article>
              <strong data-count="${item.count}">${item.display}</strong>
              <span>${item.label}</span>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="target-roles">
      ${renderPills(portfolioData.hero.targetRoles)}
    </div>
  `;

  strengthCards.innerHTML = portfolioData.strengths
    .map(
      (item) => `
        <article class="marquee-card">
          <span class="kicker">${item.kicker}</span>
          <h3>${item.title}</h3>
        </article>
      `
    )
    .join("");

  aboutStory.innerHTML = portfolioData.about.story.map((item) => `<p>${item}</p>`).join("");

  aboutFocus.innerHTML = portfolioData.about.focus
    .map(
      (item) => `
        <article class="focus-card reveal">
          <span class="focus-number">${item.number}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");

  experience.innerHTML = portfolioData.experience
    .map(
      (item) => `
        <article class="timeline-card reveal">
          <div class="timeline-meta">
            <span class="timeline-date">${item.date}</span>
            <span class="timeline-badge">${item.badge}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="timeline-company">${item.company}</p>
          <ul>
            ${item.items.map((point) => `<li>${point}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");

  project.innerHTML = `
    <article class="case-main reveal">
      <div class="case-labels">
        ${renderPills(portfolioData.project.labels)}
      </div>
      <h3>${portfolioData.project.title}</h3>
      <p class="case-summary">${portfolioData.project.summary}</p>
      <div class="case-grid">
        ${portfolioData.project.phases
          .map(
            (item) => `
              <div>
                <h4>${item.title}</h4>
                <p>${item.body}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="stack-pills" aria-label="Project technology stack">
        ${renderPills(portfolioData.project.stack)}
      </div>
    </article>
    <aside class="case-side reveal">
      ${portfolioData.project.sideHighlights
        .map(
          (item) => `
            <article>
              <h4>${item.title}</h4>
              <p>${item.body}</p>
            </article>
          `
        )
        .join("")}
    </aside>
  `;

  skills.innerHTML = portfolioData.skills
    .map(
      (item) => `
        <article class="skill-card reveal">
          <h3>${item.title}</h3>
          <div class="tag-cloud">
            ${renderPills(item.tags)}
          </div>
        </article>
      `
    )
    .join("");

  contributions.innerHTML = portfolioData.contributions
    .map(
      (item) => `
        <article class="contribution-card reveal">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");

  education.innerHTML = portfolioData.education
    .map(
      (item) => `
        <article class="education-card reveal">
          <h3>${item.title}</h3>
          <p class="education-meta">${item.meta}</p>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");

  community.innerHTML = `
    <h3>${portfolioData.community.title}</h3>
    <p>${portfolioData.community.body}</p>
  `;

  contact.innerHTML = `
    <div class="contact-copy">
      <p class="eyebrow">Contact</p>
      <h2>${portfolioData.contact.title}</h2>
      <p>${portfolioData.contact.body}</p>
      <div class="contact-links">
        ${portfolioData.contact.contactLinks.map(renderLink).join("")}
      </div>
      <div class="resource-links">
        ${portfolioData.contact.resourceLinks.map(renderLink).join("")}
        <button class="copy-button" type="button" data-copy-email aria-describedby="copy-feedback">Copy Email</button>
      </div>
      <p class="copy-feedback" id="copy-feedback" data-copy-feedback aria-live="polite"></p>
    </div>

    <form class="contact-form" data-contact-form>
      <p class="form-note" id="contact-help">
        This form drafts an email in your mail app, so you can reach out quickly without losing your message.
      </p>
      <label>
        Your name
        <input type="text" name="name" placeholder="Jane Smith" autocomplete="name" required />
      </label>
      <label>
        Company
        <input type="text" name="company" placeholder="Hiring team or company name" autocomplete="organization" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="jane@company.com" autocomplete="email" required />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="5"
          placeholder="Hi Sukhpreet, I would like to discuss a role in..."
          aria-describedby="contact-help"
          required
        ></textarea>
      </label>
      <button class="button button-primary" type="submit">Draft Email</button>
    </form>
  `;
};

renderPortfolio();

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const scrollProgress = document.querySelector(".scroll-progress");
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const sections = document.querySelectorAll("main section[id]");
const yearTarget = document.querySelector("[data-year]");
const copyButton = document.querySelector("[data-copy-email]");
const copyFeedback = document.querySelector("[data-copy-feedback]");
const contactForm = document.querySelector("[data-contact-form]");
const printButton = document.querySelector("[data-print]");
const themeButtons = document.querySelectorAll("[data-theme-toggle]");
const themeLabels = document.querySelectorAll("[data-theme-label]");
const themeStatus = document.querySelector("[data-theme-status]");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const roleTabs = document.querySelector("[data-role-tabs]");
const rolePanel = document.querySelector("[data-role-panel]");
const roleRotator = document.querySelector("[data-role-rotator]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "portfolio-theme";

const getStoredTheme = () => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch (error) {
    return;
  }
};

const getSystemTheme = () => (prefersDarkScheme.matches ? "dark" : "light");

let activeTheme = getStoredTheme() || getSystemTheme();
let activeRoleView = portfolioData.roleViews[0].id;

const syncThemeButtons = (theme) => {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = nextTheme === "dark" ? "Dark mode" : "Light mode";

  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
    button.dataset.themeCurrent = theme;
  });

  themeLabels.forEach((node) => {
    node.textContent = label;
  });
};

const syncThemeMeta = (theme) => {
  if (!themeMeta) return;
  themeMeta.setAttribute("content", theme === "dark" ? "#07111f" : "#f4f7fb");
};

const applyTheme = (theme, shouldAnnounce = false) => {
  activeTheme = theme;
  document.documentElement.dataset.theme = theme;
  syncThemeButtons(theme);
  syncThemeMeta(theme);

  if (themeStatus && shouldAnnounce) {
    themeStatus.textContent = `Theme changed to ${theme} mode.`;
    window.setTimeout(() => {
      themeStatus.textContent = "";
    }, 1800);
  }
};

applyTheme(activeTheme);

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    saveTheme(nextTheme);
    applyTheme(nextTheme, true);
  });
});

const onColorSchemeChange = () => {
  if (!getStoredTheme()) {
    applyTheme(getSystemTheme());
  }
};

if (typeof prefersDarkScheme.addEventListener === "function") {
  prefersDarkScheme.addEventListener("change", onColorSchemeChange);
} else if (typeof prefersDarkScheme.addListener === "function") {
  prefersDarkScheme.addListener(onColorSchemeChange);
}

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (roleTabs && rolePanel) {
  const renderRoleTabs = () => {
    roleTabs.innerHTML = portfolioData.roleViews
      .map(
        (item) => `
          <button
            class="role-tab"
            type="button"
            role="tab"
            id="role-tab-${item.id}"
            data-role-tab="${item.id}"
            aria-selected="${String(item.id === activeRoleView)}"
            tabindex="${item.id === activeRoleView ? "0" : "-1"}"
          >
            ${item.label}
          </button>
        `
      )
      .join("");
  };

  const renderRolePanel = () => {
    const current = portfolioData.roleViews.find((item) => item.id === activeRoleView) || portfolioData.roleViews[0];

    rolePanel.setAttribute("role", "tabpanel");
    rolePanel.setAttribute("aria-labelledby", `role-tab-${current.id}`);
    rolePanel.innerHTML = `
      <div class="role-panel-copy">
        <p class="eyebrow">Current lens</p>
        <h3 class="role-panel-title">${current.title}</h3>
        <p>${current.summary}</p>
      </div>
      <div class="role-panel-grid">
        <div class="role-panel-block">
          <h4>Why this works</h4>
          <ul class="role-panel-list">
            ${current.bullets.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="role-panel-block">
          <h4>Best-fit roles</h4>
          <div class="role-panel-pills">
            ${renderPills(current.bestFit)}
          </div>
          <p class="role-panel-note">${current.signal}</p>
        </div>
      </div>
    `;
  };

  const syncRoleView = (nextId) => {
    activeRoleView = nextId;
    renderRoleTabs();
    renderRolePanel();
  };

  renderRoleTabs();
  renderRolePanel();

  roleTabs.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const nextId = target.dataset.roleTab;
    if (!nextId) return;
    syncRoleView(nextId);
    const activeButton = roleTabs.querySelector(`[data-role-tab="${nextId}"]`);
    if (activeButton instanceof HTMLElement) {
      activeButton.focus();
    }
  });

  roleTabs.addEventListener("keydown", (event) => {
    const tabs = [...roleTabs.querySelectorAll("[data-role-tab]")];
    const currentIndex = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
    if (currentIndex === -1) return;

    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== currentIndex) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      const nextId = nextTab.getAttribute("data-role-tab");
      if (!nextId) return;
      syncRoleView(nextId);
      const activeButton = roleTabs.querySelector(`[data-role-tab="${nextId}"]`);
      if (activeButton instanceof HTMLElement) {
        activeButton.focus();
      }
    }
  });
}

if (roleRotator) {
  const roles = portfolioData.hero.targetRoles;
  let roleIndex = 0;

  const syncRoleRotator = () => {
    roleRotator.textContent = roles[roleIndex];
  };

  syncRoleRotator();

  if (roles.length > 1 && !prefersReducedMotion.matches) {
    window.setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      syncRoleRotator();
    }, 2400);
  }
}

if (header) {
  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 14);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

if (scrollProgress) {
  const syncProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(progress, 1)})`;
  };

  syncProgress();
  window.addEventListener("scroll", syncProgress, { passive: true });
  window.addEventListener("resize", syncProgress);
}

if (navToggle && nav) {
  const setNavState = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  const closeNav = () => setNavState(false);

  navToggle.addEventListener("click", () => {
    const isOpen = !nav.classList.contains("is-open");
    setNavState(isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(target) || navToggle.contains(target)) return;
    closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeNav();
    }
  });
}

const showRevealItems = () => {
  revealItems.forEach((item) => item.classList.add("is-visible"));
};

if (revealItems.length) {
  if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
    showRevealItems();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

const countNumbers = document.querySelectorAll("[data-count]");
if (countNumbers.length && "IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const node = entry.target;
        const target = Number(node.getAttribute("data-count"));
        const original = node.textContent || "";
        const suffix = original.replace(/[0-9]/g, "");
        const duration = 900;
        const startTime = performance.now();

        const tick = (currentTime) => {
          const elapsed = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          const value = Math.round(target * eased);
          node.textContent = `${value}${suffix}`;

          if (elapsed < 1) {
            window.requestAnimationFrame(tick);
          } else {
            node.textContent = original;
          }
        };

        window.requestAnimationFrame(tick);
        observer.unobserve(node);
      });
    },
    { threshold: 0.4 }
  );

  countNumbers.forEach((item) => countObserver.observe(item));
}

if (navLinks.length && sections.length && "IntersectionObserver" in window) {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${entry.target.id}`;
          if (isMatch) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { threshold: 0.45, rootMargin: "-12% 0px -38% 0px" }
  );

  sections.forEach((section) => activeObserver.observe(section));
}

if (!prefersReducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("pointermove", (event) => {
    document.body.style.setProperty("--pointer-x", `${event.clientX}px`);
    document.body.style.setProperty("--pointer-y", `${event.clientY}px`);
  });
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("sukhpreet1616@gmail.com");
      if (copyFeedback) {
        copyFeedback.textContent = "Email copied to clipboard.";
      }
    } catch (error) {
      if (copyFeedback) {
        copyFeedback.textContent = "Copy failed. Please use sukhpreet1616@gmail.com.";
      }
    }

    if (copyFeedback) {
      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 2200);
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subjectLine = company
      ? `Opportunity from ${company} - ${name}`
      : `Portfolio inquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      "",
      message
    ].join("\n");

    window.location.href =
      `mailto:sukhpreet1616@gmail.com?subject=${encodeURIComponent(subjectLine)}` +
      `&body=${encodeURIComponent(body)}`;
  });
}

if (printButton) {
  printButton.addEventListener("click", () => {
    window.print();
  });
}

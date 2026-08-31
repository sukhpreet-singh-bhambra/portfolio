document.documentElement.classList.add("js");

const portfolioData = {
  hero: {
    eyebrow: "Targeting Full Stack Developer roles in Ontario and remote Canadian teams",
    title: "Full-stack developer for React, Node, and fintech platforms.",
    lead:
      "Sukhpreet is a Full Stack Developer and Senior Technical Lead with 10+ years of software engineering experience across React.js, Next.js, Node.js, Express.js, TypeScript, RESTful APIs, databases, cloud deployments, and enterprise banking platforms.",
    portrait: {
      src: "assets/images/sukhpreet-portrait.jpeg",
      alt: "Portrait of Sukhpreet Singh Bhambra",
      caption: "Full Stack Developer | Senior Technical Lead"
    },
    ctas: [
      { className: "button button-primary", href: "#experience", label: "Explore Experience" },
      { className: "button button-secondary", href: "#projects", label: "View Projects" },
      { className: "button button-ghost", href: "resume.html", label: "Open Resume" }
    ],
    quickFacts: [
      "Kitchener, Ontario",
      "10+ years in software engineering",
      "React, Next.js, Node.js, TypeScript",
      "Certified ScrumMaster (CSM)"
    ],
    roleRotatorLabel: "Current role focus",
    panelLabel: "Candidate Snapshot",
    panelTitle: "Builds end-to-end features with enterprise delivery discipline.",
    panelBody:
      "From responsive React interfaces to backend services, REST APIs, database changes, and cloud release validation, Sukhpreet brings hands-on implementation depth plus the judgment of a senior technical lead.",
    metrics: [
      { count: 10, display: "10+", label: "Years in software engineering" },
      { count: 10, display: "10+", label: "Team members coordinated in delivery leadership" },
      { count: 1, display: "1st", label: "Place at the ACSIT Capstone Showcase" },
      { count: 50, display: "50+", label: "Classrooms and labs supported in Canadian IT operations" }
    ],
    targetRoles: [
      "Full Stack Developer",
      "React Developer",
      "Node.js Developer",
      "Senior Software Engineer",
      "Frontend Developer",
      "Backend Developer"
    ]
  },
  strengths: [
    {
      kicker: "Full-stack delivery",
      title: "Builds React and Next.js interfaces, Node/Express/NestJS services, REST APIs, and database-backed workflows."
    },
    {
      kicker: "Data and API depth",
      title: "Strong with PostgreSQL, MongoDB, Oracle, SQL/PL-SQL, indexing, query tuning, and API integration."
    },
    {
      kicker: "Enterprise maturity",
      title: "Senior technical lead experience across code reviews, Scrum delivery, CI/CD, AWS, production support, and RCA."
    }
  ],
  about: {
    story: [
      "Sukhpreet's strongest fit in this version of the portfolio is full-stack development for teams that need React, Node, APIs, database work, and dependable delivery habits. Across 10+ years, he has worked through the full SDLC: requirements, technical design, implementation, testing, release validation, troubleshooting, and production support.",
      "He brings a practical mix for full-stack developer roles: modern Canadian web development training, senior technical lead experience, fintech and lending-domain depth, and hands-on engineering across frontend components, backend services, REST APIs, databases, and cloud-hosted environments."
    ],
    focus: [
      {
        number: "01",
        title: "React and Next.js frontends",
        body:
          "Develops responsive, reusable user interfaces using React.js, Next.js, TypeScript, Redux, Context API, HTML5, and CSS3."
      },
      {
        number: "02",
        title: "Node, API, and service layers",
        body:
          "Builds backend services and RESTful API integrations with Node.js, Express.js, NestJS, Java, Spring Boot, and microservices-oriented patterns."
      },
      {
        number: "03",
        title: "Database and delivery discipline",
        body:
          "Works across PostgreSQL, MongoDB, Oracle, SQL/PL-SQL, indexing, query tuning, Git/GitHub, CI/CD, AWS, code reviews, and Agile/Scrum delivery."
      }
    ]
  },
  roleViews: [
    {
      id: "fullstack",
      label: "Full Stack",
      title: "Best when the team needs a developer who can connect UI, services, APIs, data, and deployment readiness.",
      summary:
        "This lens highlights Sukhpreet's ability to build end-to-end application features, work across frontend and backend boundaries, and keep delivery aligned through strong SDLC and Scrum habits.",
      bullets: [
        "Built full-stack features using React.js, Next.js, Node.js, Express.js, NestJS, RESTful APIs, PostgreSQL, MongoDB, Java, and Spring Boot.",
        "Delivered Credit Pulse as a full-stack fintech platform with borrower onboarding, document upload, credit assessment, admin review, and lending decision workflows.",
        "Comfortable across requirements, technical design, implementation, API integration, testing, UAT, deployment, and production support."
      ],
      bestFit: ["Full Stack Developer", "Senior Software Engineer", "React/Node Developer", "FinTech Developer"],
      signal:
        "This is the strongest lens for employers hiring a full-stack developer who can ship features and understand enterprise delivery constraints."
    },
    {
      id: "frontend",
      label: "Frontend",
      title: "Best when the team needs polished, maintainable React interfaces connected to real business workflows.",
      summary:
        "This view centers on modern frontend development: React components, Next.js pages, TypeScript, state management, responsive design, validation, and API-connected product flows.",
      bullets: [
        "Hands-on with React.js, Next.js, TypeScript, Redux, Context API, HTML5, CSS3, Bootstrap, and responsive UI patterns.",
        "Created frontend workflows for Credit Pulse covering loan applications, document uploads, credit assessment, admin review, and decision support.",
        "Builds reusable components and keeps frontend work aligned with backend APIs, validation rules, and user-facing business processes."
      ],
      bestFit: ["React Developer", "Frontend Developer", "Next.js Developer", "Full Stack Developer"],
      signal:
        "This lens is strongest for teams that want frontend implementation backed by API, database, and domain understanding."
    },
    {
      id: "backend",
      label: "Backend & Data",
      title: "Best when the team needs API, service, and database work from someone who understands production impact.",
      summary:
        "This view focuses on backend services, REST API integrations, microservices, SQL/PL-SQL, PostgreSQL, MongoDB, Oracle, performance tuning, and production troubleshooting.",
      bullets: [
        "Designed and enhanced backend services, REST APIs, microservices, Java/Spring Boot components, and Express/NestJS application layers.",
        "Strong in PostgreSQL, MongoDB, Oracle, database design, indexing, query tuning, data troubleshooting, and performance analysis.",
        "Resolved production issues through TypeScript/Java debugging, log analysis, REST API testing, SQL troubleshooting, RCA, and release validation."
      ],
      bestFit: ["Backend Developer", "Node.js Developer", "API Developer", "Senior Software Engineer"],
      signal:
        "This lens is strongest for teams modernizing API-backed products or maintaining data-heavy enterprise systems."
    }
  ],
  experience: [
    {
      date: "Jan 2026 - Apr 2026",
      badge: "Canadian Experience",
      title: "Information Technology Field Technician",
      company: "Conestoga College, Kitchener, ON",
      items: [
        "Provided technical support across 50+ classrooms and labs, troubleshooting hardware, software, network, printer, projector, and A/V issues.",
        "Strengthened customer-facing communication, issue diagnosis, documentation, and operational support skills in a Canadian enterprise IT environment."
      ]
    },
    {
      date: "Apr 2024 - Dec 2024",
      badge: "Senior Technical Lead",
      title: "Senior Technical Lead",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Led end-to-end design and delivery of banking and lending enhancements for FinnOne Neo CAS/LMS across React.js, Next.js, TypeScript, Express.js, Java/Spring Boot, RESTful APIs, PostgreSQL, and Oracle.",
        "Designed and enhanced frontend components, backend services, REST APIs, and microservices for applications deployed across AWS and Oracle Cloud UAT and production environments.",
        "Coordinated a 10+ member cross-functional engineering team across development, QA, Product, cloud/DevOps, support, and business functions.",
        "Resolved complex application and production issues through TypeScript/Java debugging, log analysis, REST API testing, SQL troubleshooting, defect triage, and performance optimization."
      ]
    },
    {
      date: "Apr 2021 - Mar 2024",
      badge: "Technical Lead",
      title: "Technical Lead",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Designed, developed, and supported full-stack enterprise banking enhancements using React.js, Next.js, TypeScript, Express.js, Java, Spring Boot, Hibernate, RESTful APIs, PostgreSQL, Oracle, SQL, and PL/SQL.",
        "Developed and enhanced microservices, backend services, REST API integrations, and reusable application components across frontend, service, and database layers.",
        "Contributed to database design, indexing, SQL optimization, query tuning, data troubleshooting, and application performance analysis.",
        "Mentored developers on React, backend development, API integration, microservices, debugging, coding standards, and engineering best practices."
      ]
    },
    {
      date: "Apr 2019 - Mar 2021",
      badge: "Senior Software Engineer",
      title: "Senior Software Engineer",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Developed full-stack banking application features for FinnOne Neo CAS using React.js, Next.js, TypeScript, Express.js, Java/Spring Boot, REST APIs, PostgreSQL, Oracle, SQL, and PL/SQL.",
        "Built and enhanced frontend components, backend services, RESTful APIs, and microservices supporting end-to-end lending workflows.",
        "Troubleshot application issues through TypeScript/Java debugging, log analysis, REST API testing, SQL/PL-SQL validation, database troubleshooting, patch testing, and post-deployment monitoring."
      ]
    },
    {
      date: "Jan 2015 - Mar 2019",
      badge: "Career Foundation",
      title: "Software Engineer / Associate Software Engineer / Internship Trainee",
      company: "Nucleus Software Exports Pvt. Ltd., Noida, India",
      items: [
        "Developed, enhanced, tested, and maintained Java-based application components for FinnOne CAS and FinnOne Neo CAS.",
        "Contributed to backend development, business-logic enhancements, database queries, SQL validation, application integrations, and defect resolution.",
        "Supported requirements clarification, technical analysis, development, testing, release documentation, deployment support, and production issue resolution."
      ]
    }
  ],
  project: {
    labels: ["Full Stack", "FinTech", "AWS Deployed", "Award Winning"],
    title: "Credit Pulse - Digital Loan Origination & Credit Assessment Platform",
    summary:
      "Credit Pulse is a full-stack fintech platform for loan applications, document uploads, credit assessment, administrative review, and lending decision workflows. Sukhpreet contributed as Product Owner, Scrum Master, Frontend Developer, and Backend Developer.",
    phases: [
      {
        title: "Product workflow",
        body:
          "Built borrower onboarding, loan application, document upload, credit assessment, admin review, and lending decision flows informed by real lending-domain experience."
      },
      {
        title: "Full-stack build",
        body:
          "Designed and integrated frontend workflows, backend services, REST APIs, JWT authentication, and database operations using Next.js, React.js, NestJS, PostgreSQL, MongoDB, and Bootstrap."
      },
      {
        title: "Cloud outcome",
        body:
          "Deployed on AWS and won First Place at the ACSIT Capstone Showcase 2026, validating the product concept, execution quality, and release readiness."
      }
    ],
    stack: ["Next.js", "React.js", "NestJS", "PostgreSQL", "MongoDB", "Bootstrap", "REST APIs", "JWT", "AWS"],
    sideHighlights: [
      {
        title: "Employee Management System",
        body: "Built a MERN stack personal project using MongoDB, Express.js, React.js, and Node.js with CRUD, search, filtering, profile management, and validation."
      },
      {
        title: "Reusable React work",
        body: "Created modular frontend components and responsive views that connect cleanly with API-backed business workflows."
      },
      {
        title: "REST API design",
        body: "Designed backend services and RESTful APIs for reliable data management and frontend/backend integration."
      },
      {
        title: "Version control",
        body: "Used Git and GitHub for source-code management, collaboration habits, and structured development workflow."
      }
    ]
  },
  skills: [
    {
      title: "Languages & Frontend",
      tags: ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Redux", "Context API", "HTML5", "CSS3", "Responsive Design"]
    },
    {
      title: "Backend & APIs",
      tags: ["Node.js", "Express.js", "NestJS", "RESTful APIs", "Backend Services", "Microservices", "Java", "Spring Boot", "Hibernate"]
    },
    {
      title: "Databases, Cloud & DevOps",
      tags: ["PostgreSQL", "MongoDB", "Oracle Database", "SQL", "PL/SQL", "Database Design", "Indexing", "Query Tuning", "AWS", "Oracle Cloud", "Git", "GitHub", "CI/CD"]
    },
    {
      title: "Testing, Delivery & Domain",
      tags: ["Postman", "JIRA", "API Testing", "UAT Support", "Defect Triage", "RCA", "Agile", "Scrum", "Code Reviews", "FinnOne Neo CAS/LMS", "Digital Lending"]
    }
  ],
  contributions: [
    {
      title: "Best fit for teams that need",
      body: "A full-stack developer who can move confidently between React interfaces, Node services, REST APIs, and database-backed features."
    },
    {
      title: "Especially valuable in",
      body: "Fintech, lending, SaaS, and enterprise product environments where code quality, performance, security-minded workflows, and release readiness matter."
    },
    {
      title: "Why the profile stands out",
      body: "It combines modern full-stack training, senior technical lead experience, Certified ScrumMaster discipline, and deep banking-platform context."
    }
  ],
  education: [
    {
      title: "Post Graduate Ontario Certificate - Web Development",
      meta: "Conestoga College, Kitchener, ON | Jan 2025 - Apr 2026",
      body:
        "Graduated with High Distinction, earned a 3.9 / 4.0 CGPA and 92%, and completed coursework in full-stack development, JavaScript, React.js, Node.js, Express.js, MongoDB, PostgreSQL, REST APIs, testing, and Agile development."
    },
    {
      title: "WES Verified Advanced Credentials",
      meta: "MCA, PGDCA, BCA",
      body:
        "Verified international credentials equivalent to a Canadian master's degree, one-year postgraduate diploma, and four-year bachelor's degree."
    },
    {
      title: "Awards & Certifications",
      meta: "Technical credibility backed by outcomes",
      body:
        "Certified ScrumMaster (CSM), Docker Foundations Professional Certificate, SQL Basic, Intermediate, and Advanced certificates, President's Honour List, First Place at the ACSIT Capstone Showcase 2026, and IELTS General Training overall band 8.0."
    }
  ],
  community: {
    title: "Community and campus involvement",
    body:
      "IT Club member, Orientation Volunteer, Helena Webb Mentorship Program mentee, Student Experience volunteer mentor, and Snack & Chat volunteer at Conestoga College. These experiences reinforce communication, mentoring, teamwork, and community engagement alongside technical work."
  },
  contact: {
    title: "Ready for Full Stack Developer, React, Node.js, and fintech software roles in Ontario and remote Canadian teams.",
    body:
      "Especially relevant for teams that need React and Next.js interfaces, Node/Express/NestJS services, REST APIs, database work, cloud release readiness, and senior engineering judgment. Reach out by email, phone, LinkedIn, or GitHub.",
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
      { href: "resume.html", label: "Print / Save Resume PDF" },
      { href: "assets/resume/Sukhpreet-Singh-Bhambra-Resume.docx", label: "Download DOCX", download: true }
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
        Share a role, project, or hiring conversation you would like to discuss.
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

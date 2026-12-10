/* Badr Ahmed portfolio content and interactions */

const GITHUB_BASE = "https://github.com/Badr550/";
const RAW_BASE = "https://raw.githubusercontent.com/Badr550/";

const projects = [
  {
    categories: ["py", "ml", "pbi", "app"],
    stack: "Python + scikit-learn + MLflow + Power BI",
    title: "RealEstate Price Prediction",
    image: RAW_BASE + "RealEstate-Price-Prediction/main/images/Investment_Opportunity_and_Comparative_Market_Screen.png",
    description: "A team project using housing data for price prediction, market analysis and investment opportunity exploration.",
    bullets: [
      "Worked on a team project using a 2,919-record housing dataset, split into 1,460 training and 1,459 test records. Engineered neighbourhood price averages and medians, neighbourhood price rank, price relative to the neighbourhood, total area, house age and a quality score.",
      "Trained Linear Regression, Random Forest and Gradient Boosting with every run tracked in MLflow. Gradient Boosting reached R2 0.987 on the notebook's test split.",
      "Built a Streamlit app for single-property valuation and two Power BI reports, one for the market and one for investment opportunity."
    ],
    question: "Where should an investor look, which neighbourhoods offer better price per square foot, and how do properties compare?",
    finding: "RL zoning accounts for 80.1% of total sales value, single-storey homes account for 50.3% of transactions, and the average is 120.90 per square foot.",
    tags: ["Python", "pandas", "scikit-learn", "MLflow", "Power BI", "DAX", "Streamlit"],
    github: "RealEstate-Price-Prediction",
    site: "",
    link: { label: "View Dashboards", href: GITHUB_BASE + "RealEstate-Price-Prediction/tree/main/images" },
    filters: ["py", "ml", "pbi", "app"]
  },
  {
    categories: ["py", "ml", "app"],
    stack: "Python + LangChain + ChromaDB",
    title: "PolicyPulse",
    image: "https://i.ytimg.com/vi/nm-MEpD4dJA/sddefault.jpg",
    video: "https://youtu.be/nm-MEpD4dJA",
    description: "A retrieval-augmented assistant that answers questions about EDPB guidelines and shows the source passages behind each answer.",
    bullets: [
      "Built a retrieval-augmented assistant over an 18-page EDPB guidelines PDF, split into 500-character chunks with 50-character overlap, about 35 passages in total.",
      "Embedded the passages with all-MiniLM-L6-v2 into a ChromaDB cosine index, retrieved the top 5 passages above a 0.5 similarity cutoff, and generated answers with Llama 3.3 70B on Groq at temperature 0.",
      "Added a second LLM pass that labels each answer VERIFIED or WARNING against the retrieved text, and a Gradio interface that shows the passages used with page numbers and cosine scores."
    ],
    question: "Can a policy document be queried in plain language without the answer drifting away from what the document actually says?",
    finding: "Every answer shows its source passages, page numbers and cosine scores, so the claim can be checked against the original document.",
    tags: ["Python", "LangChain", "ChromaDB", "Groq", "Gradio"],
    github: "PolicyPulse",
    site: "",
    link: { label: "View Project", href: GITHUB_BASE + "PolicyPulse" },
    filters: ["py", "ml", "app"]
  },
  {
    categories: ["py", "ml", "app"],
    stack: "Python + FAISS + Whisper + Streamlit",
    title: "AI Interview Assistant",
    image: "",
    description: "An interview practice application that retrieves role-specific questions, evaluates written answers and accepts spoken responses.",
    bullets: [
      "Built a FAISS index over a 500-question interview dataset with sentence-transformer embeddings and retrieved the closest questions for a chosen role.",
      "Scored each answer against the ideal answer with a semantic similarity model.",
      "Transcribed spoken answers with Whisper and displayed the question, score and feedback in a Streamlit interface."
    ],
    question: "Can someone practise an interview answer and receive feedback that is relevant to the chosen role?",
    finding: "The retriever was checked with a self-retrieval test before use, and the feedback highlights gaps in an answer rather than giving only a pass or fail.",
    tags: ["Python", "FAISS", "Whisper", "Streamlit"],
    github: "AI-Powered-Interview-Assistant",
    site: "",
    link: { label: "View Project", href: GITHUB_BASE + "AI-Powered-Interview-Assistant" },
    filters: ["py", "ml", "app"]
  },
  {
    categories: ["sql"],
    stack: "SQL + Database Design",
    title: "Restaurant Database",
    image: RAW_BASE + "project_database/main/ERD_after_normalisation.png",
    description: "A relational database project covering the design, normalisation and implementation of a restaurant schema.",
    bullets: [
      "Modelled entities and relationships in an ERD, normalised the design to 3NF and documented the mapping from the original tables.",
      "Built the schema in SQL and wrote five analysis queries.",
      "Kept the report, ERD, mapping and query-run screenshots in the repository."
    ],
    question: "How can restaurant orders, menu items and staff data be structured consistently enough to support useful queries?",
    finding: "Five analysis queries were run against the built schema, with the query runs documented in the repository alongside the report.",
    tags: ["SQL", "Database Design", "Normalisation"],
    github: "project_database",
    site: "",
    link: { label: "View Project", href: GITHUB_BASE + "project_database" },
    filters: ["sql"]
  },
  {
    categories: ["web"],
    stack: "HTML5 + CSS3",
    title: "LUGX Store Landing Page",
    image: RAW_BASE + "wep_Store/main/images/banner-image.jpg",
    description: "A gaming store landing page with a home page and a separate contact page, built in HTML5 and CSS3 from a single stylesheet.",
    bullets: [
      "Built the home and contact pages in HTML5 and styled them with one stylesheet.",
      "Recreated the LUGX layout, including navigation, banner, category and top-game cards, and footer.",
      "Organised the site images in one folder so the pages run by opening them in a browser."
    ],
    question: "Can a static page hold a complete storefront layout without a framework or build step?",
    finding: "The landing page runs from its HTML and CSS files plus the image folder, without a JavaScript framework or installation step.",
    tags: ["HTML5", "CSS3"],
    github: "wep_Store",
    site: "https://badr550.github.io/wep_Store/",
    link: { label: "Visit Store", href: GITHUB_BASE + "wep_Store" },
    filters: ["web"]
  }
];

const skills = [
  {
    title: "Data Analysis",
    items: ["pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis"]
  },
  {
    title: "Machine Learning",
    items: ["scikit-learn", "Regression", "Classification", "Feature Engineering", "Model Evaluation", "Train and Test Splits"]
  },
  {
    title: "AI and LLM Applications",
    items: ["LangChain", "ChromaDB", "FAISS", "Retrieval-Augmented Generation", "Embeddings", "Semantic Search"]
  },
  {
    title: "Databases and SQL",
    items: ["SQL", "Relational Database Design", "Database Normalisation"]
  },
  {
    title: "Python",
    items: ["Python", "pandas", "NumPy", "Jupyter Notebook"]
  },
  {
    title: "BI and Visualization",
    items: ["Power BI", "DAX", "Power Query", "Matplotlib", "Seaborn", "Streamlit"]
  },
  {
    title: "Programming",
    items: ["Python", "SQL", "R", "C++", "Java"]
  },
  {
    title: "Tools",
    items: ["Git and GitHub", "Jupyter Notebook", "VS Code", "Microsoft Excel", "MLflow"]
  }
];

const workflowSteps = [
  "Understand the question",
  "Prepare and explore data",
  "Build and evaluate a model",
  "Present findings"
];

const projectList = document.querySelector("#project-list");
const skillList = document.querySelector("#skill-list");
const workflowList = document.querySelector("#workflow-list");

function createTagList(tags) {
  return tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function initials(title) {
  const words = title.split(" ").filter((word) => word.length > 1);

  if (words.length > 1) {
    return words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  }

  const camel = title.match(/[A-Z]/g);
  return (camel && camel.length > 1 ? camel.slice(0, 2).join("") : title.slice(0, 2)).toUpperCase();
}

/* The gradient tile always renders behind the screenshot, so a missing or
   blocked image file leaves a deliberate placeholder instead of a broken icon. */
function createPlaceholder(project) {
  return `
    <div class="project-placeholder">
      <span class="project-mark">${initials(project.title)}</span>
      <strong>${project.title}</strong>
      <small>${project.stack}</small>
    </div>
  `;
}

function createVisual(project) {
  const images = Array.isArray(project.image)
    ? project.image
    : project.image
      ? [{ src: project.image, alt: project.title + " project screenshot" }]
      : [];

  const media = images.length > 1
    ? `<div class="project-gallery">${images
        .map((item) => `<img src="${item.src}" alt="${item.alt}" loading="lazy" onerror="this.remove()">`)
        .join("")}</div>`
    : images.length === 1
      ? `<img src="${images[0].src}" alt="${images[0].alt}" loading="lazy" onerror="this.remove()">`
      : "";

  const frame = `
      <div class="project-image${project.video ? " project-image--video" : ""}">
        ${createPlaceholder(project)}
        ${media}
      </div>
    `;

  const visualHref = project.video || project.site || project.link.href;
  const visualLabel = project.video
    ? `Watch the demo video: ${project.title}`
    : `${project.link.label}: ${project.title}`;

  return `
    <div class="project-visual">
      <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
      ${visualHref
        ? `<a class="project-link" href="${visualHref}" target="_blank" rel="noopener noreferrer" aria-label="${visualLabel}">${frame}</a>`
        : `<div class="project-link">${frame}</div>`}
    </div>
  `;
}

function createActions(project) {
  const githubHref = GITHUB_BASE + project.github;
  const primaryHref = project.site || project.link.href;

  const primary = primaryHref
    ? `<a class="button button-primary" href="${primaryHref}" target="_blank" rel="noopener noreferrer">${project.link.label}</a>`
    : `<button class="button button-primary is-disabled" type="button" disabled aria-disabled="true">${project.link.label}</button>`;

  const secondary = `<a class="button button-secondary" href="${githubHref}" target="_blank" rel="noopener noreferrer">View on GitHub</a>`;

  return primary + secondary;
}

function createProjectCard(project) {
  const bullets = project.bullets
    .map((bullet) => `<li>${bullet}</li>`)
    .join("");

  const finding = project.finding
    ? `<div class="project-detail">
         <h4>What I found</h4>
         <p>${project.finding}</p>
       </div>`
    : "";

  return `
    <article class="project-card" data-categories="${project.filters.join(" ")}">
      ${createVisual(project)}

      <div class="project-content">
        <p class="project-stack">${project.stack}</p>
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>

        <div class="project-detail project-detail--list">
          <h4>What I did</h4>
          <ul>${bullets}</ul>
        </div>

        <div class="project-detail">
          <h4>Business question</h4>
          <p>${project.question}</p>
        </div>

        ${finding}

        <div class="tag-list">${createTagList(project.tags)}</div>

        <div class="project-actions">
          ${createActions(project)}
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  projectList.innerHTML = projects.map(createProjectCard).join("");
}

function renderSkills() {
  skillList.innerHTML = skills.map((group) => `
    <article class="skill-card">
      <h3>${group.title}</h3>
      <div class="tag-list">${createTagList(group.items)}</div>
    </article>
  `).join("");
}

function renderWorkflow() {
  workflowList.innerHTML = workflowSteps.map((step, index) => `
    <div class="workflow-step">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <p>${step}</p>
    </div>
  `).join("");
}

function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-button");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      document.querySelectorAll(".project-card").forEach((card) => {
        const categories = card.dataset.categories.split(" ");
        const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);
        card.hidden = !shouldShow;
      });
    });
  });
}

renderProjects();
renderSkills();
renderWorkflow();
setupProjectFilters();
/* Hero chart: a quiet violet data graphic that draws itself, then breathes. */
(function () {
  try {
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var canvas = hero.querySelector(".hero-field");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, raf = null, t0 = 0, visible = true;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var DRAW_IN = 2600;
    var POINTS = 34;

    var box = { left: 0, right: 0, top: 0, bottom: 0 };

    function measure() {
      var rect = hero.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * DPR);
      canvas.height = Math.round(h * DPR);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      var container = hero.querySelector(".container");
      var visual = hero.querySelector(".hero-visual");
      var intro = hero.querySelector(".hero-intro");
      var social = hero.querySelector(".social-links");
      var cr = container ? container.getBoundingClientRect() : rect;

      box.left = Math.max(0, cr.left - rect.left);
      box.right = visual
        ? visual.getBoundingClientRect().left - rect.left - 20
        : box.left + cr.width * 0.62;
      box.top = intro ? intro.getBoundingClientRect().top - rect.top - 4 : h * 0.30;
      box.bottom = social ? social.getBoundingClientRect().top - rect.top - 12 : h * 0.80;

      if (box.bottom - box.top < 100) {
        box.top = h * 0.30;
        box.bottom = h * 0.80;
      }
    }

    function value(i, t, series) {
      var a = Math.sin(i * 0.34 + t * series.sp + series.off);
      var b = Math.sin(i * 0.83 + t * series.sp * 1.3 + series.off * 2.1);
      var c = Math.sin(i * 0.17 + t * series.sp * 0.6 + series.off * 3.4);
      return 0.5 + series.amp * (0.75 * a + 0.28 * b + 0.85 * c);
    }

    function plot(series, t, colour, width, progress, dots) {
      var span = box.right - box.left;
      var height = box.bottom - box.top;
      var pts = [];
      for (var i = 0; i < POINTS; i++) {
        var x = box.left + (span * i) / (POINTS - 1);
        var v = Math.max(0.02, Math.min(0.98, value(i, t, series)));
        var y = box.bottom - 6 - v * (height - 18);
        pts.push({ x: x, y: y });
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(box.left - 2, box.top - 24, span * progress + 4, height + 48);
      ctx.clip();

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var j = 0; j < pts.length - 1; j++) {
        var p0 = pts[j === 0 ? 0 : j - 1];
        var p1 = pts[j];
        var p2 = pts[j + 1];
        var p3 = pts[j + 2 < pts.length ? j + 2 : pts.length - 1];
        ctx.bezierCurveTo(
          p1.x + (p2.x - p0.x) / 6, p1.y + (p2.y - p0.y) / 6,
          p2.x - (p3.x - p1.x) / 6, p2.y - (p3.y - p1.y) / 6,
          p2.x, p2.y
        );
      }
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();

      if (series.fill) {
        ctx.lineTo(pts[pts.length - 1].x, box.bottom);
        ctx.lineTo(pts[0].x, box.bottom);
        ctx.closePath();
        var g = ctx.createLinearGradient(0, box.top, 0, box.bottom);
        g.addColorStop(0, "rgba(139, 92, 246, 0.18)");
        g.addColorStop(1, "rgba(139, 92, 246, 0)");
        ctx.fillStyle = g;
        ctx.fill();
      }

      if (dots) {
        ctx.fillStyle = "rgba(192, 132, 252, 0.45)";
        for (var k = 0; k < pts.length; k += 5) {
          ctx.beginPath();
          ctx.arc(pts[k].x, pts[k].y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    var series = [
      { amp: 0.34, sp: 0.15, off: 0.0, colour: "rgba(167, 139, 250, 0.46)", width: 1.7, fill: true, dots: true },
      { amp: 0.24, sp: 0.10, off: 2.4, colour: "rgba(139, 92, 246, 0.18)", width: 1.1, fill: false, dots: false },
      { amp: 0.18, sp: 0.20, off: 5.1, colour: "rgba(192, 132, 252, 0.12)", width: 1.0, fill: false, dots: false }
    ];

    function draw(elapsed) {
      ctx.clearRect(0, 0, w, h);

      var rows = 4;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      for (var r = 1; r <= rows; r++) {
        var gy = Math.round(box.top + ((box.bottom - box.top) * r) / rows) + 0.5;
        ctx.beginPath();
        ctx.moveTo(box.left, gy);
        ctx.lineTo(box.right, gy);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.075)";
      ctx.beginPath();
      ctx.moveTo(box.left, box.bottom + 0.5);
      ctx.lineTo(box.right, box.bottom + 0.5);
      ctx.stroke();

      var p = Math.min(1, elapsed / DRAW_IN);
      var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var t = elapsed / 1000;

      for (var i = 0; i < series.length; i++) {
        plot(series[i], t, series[i].colour, series[i].width, eased, series[i].dots);
      }
    }

    function step(now) {
      if (!t0) t0 = now;
      draw(now - t0);
      raf = window.requestAnimationFrame(step);
    }

    function stop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = null;
      }
    }

    function start() {
      if (reduce.matches || raf || !visible || document.hidden) return;
      raf = window.requestAnimationFrame(step);
    }

    function setup() {
      measure();
      stop();
      if (reduce.matches) {
        draw(DRAW_IN);
        return;
      }
      t0 = 0;
      start();
    }

    setup();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 220);
    });

    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) start(); else stop();
        });
      }, { threshold: 0 });
      io.observe(hero);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    if (reduce.addEventListener) {
      reduce.addEventListener("change", setup);
    } else if (reduce.addListener) {
      reduce.addListener(setup);
    }
  } catch (err) {
    if (window.console && window.console.warn) console.warn("Hero chart skipped:", err);
  }
})();



/* Alternating project rows: odd row text left, even row text right. */
(function () {
  try {
    var list = document.getElementById("project-list");
    if (!list) return;

    function sync() {
      var visible = 0;
      var cards = list.querySelectorAll(".project-card");
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (card.hidden) {
          card.removeAttribute("data-align");
          continue;
        }
        card.setAttribute("data-align", visible % 2 === 0 ? "text-right" : "text-left");
        visible++;
      }
    }

    sync();

    if (window.MutationObserver) {
      new MutationObserver(sync).observe(list, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden"]
      });
    }
  } catch (error) {}
})();

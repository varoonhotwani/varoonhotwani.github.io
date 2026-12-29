// ---------- Data ----------
const skillGroups = {
  "Languages": ["Python", "JavaScript", "SQL", "Java", "C++"],
  "AI and vision": ["Anthropic API", "scikit-learn", "BLIP", "CLIP", "OpenCV"],
  "Web and mobile": ["HTML5", "CSS3", "React.js", "Next.js", "Flutter"],
  "Backend": ["FastAPI", "Node.js", "Express.js", "ASP.NET Core", "Spring Boot"],
  "Databases": ["PostgreSQL", "MongoDB", "Prisma", "MySQL"],
  "Tools": ["Git", "GitHub", "Google Colab", "Figma", "Postman", "VS Code"]
};

const github = "https://github.com/varoonhotwani/";

const projects = [
  {
    name: "Vigil, an AI SOC analyst",
    text: "Reads security logs, investigates attacks and links every finding to a log line. It asks a person before taking any action.",
    stack: ["Python", "FastAPI", "scikit-learn"],
    links: { "Code": github + "vigil-soc" }
  },
  {
    name: "AI Agent Firewall",
    text: "Checks an AI agent's tool calls against a policy to limit prompt injection, unsafe file access and data leaks.",
    stack: ["Python"],
    links: { "Code": github + "ai-agent-firewall" }
  },
  {
    name: "SOC Triage Agent",
    text: "An agent that investigates server logs with read-only tools and reports what it finds using MITRE ATT&CK techniques.",
    stack: ["Python", "Anthropic API"],
    links: { "Code": github + "soc-triage-agent" }
  },
  {
    name: "Network Intrusion Detector",
    text: "An attack detection model trained on NSL-KDD. It scored 86% accuracy and 0.96 ROC AUC on the separate test set.",
    stack: ["Python", "scikit-learn"],
    links: { "Code": github + "network-intrusion-detector" }
  },
  {
    name: "Roman Urdu Mood Reader",
    text: "Tells whether a Roman Urdu sentence sounds positive or negative, whatever the spelling. 78% accuracy on 1,653 unseen sentences.",
    stack: ["Python", "scikit-learn", "JavaScript"],
    links: { "Live demo": "https://varoonhotwani.github.io/roman-urdu-mood/", "Code": github + "roman-urdu-mood" }
  },
  {
    name: "AR shopping app with authenticity checks",
    text: "My final year project, in progress with a team of four. It combines AR product viewing, blockchain-backed authenticity checks and fraud detection.",
    stack: ["Flutter"],
    links: {}
  },
  {
    name: "EveryDayTools",
    text: "A free website with 35 image, PDF, text and calculator tools. Files stay on the visitor's own device.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    links: { "Live site": "https://every-day-tools.netlify.app" }
  },
  {
    name: "AI Chatbot SaaS",
    text: "A chat application with JWT sign-in and answers that stream in as they are written.",
    stack: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Anthropic API"],
    links: {}
  },
  {
    name: "SplitEasy",
    text: "An installable web app for splitting group expenses, with an algorithm that reduces debts to fewer payments.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    links: {}
  },
  {
    name: "Image captioning and visual question answering",
    text: "Computer vision lab work that describes pictures and answers questions about them, tested on part of MS-COCO 2017.",
    stack: ["Python", "BLIP", "CLIP", "Google Colab"],
    links: {}
  },
  {
    name: "Cyber Cafe POS",
    text: "A point-of-sale system for a cyber cafe, with a browser front end and an API behind it.",
    stack: ["HTML5", "CSS3", "JavaScript", "ASP.NET Core"],
    links: {}
  },
  {
    name: "Online Shopping Store database",
    text: "A database course project with a full schema, sample data, queries and an ER diagram.",
    stack: ["SQL"],
    links: {}
  }
];

// ---------- Helpers ----------
const byId = (id) => document.getElementById(id);

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

const usedIn = (skill) => projects.filter((project) => project.stack.includes(skill));

// ---------- Skills: each one that appears in a project becomes a filter ----------
let activeSkill = null;

function drawSkills() {
  for (const [group, skills] of Object.entries(skillGroups)) {
    const box = make("div");
    const list = make("div", "skill-list");
    box.append(make("h3", "", group), list);

    for (const skill of skills) {
      const count = usedIn(skill).length;
      const item = make(count ? "button" : "span", "skill", skill);
      if (count) {
        item.type = "button";
        item.dataset.skill = skill;
        item.setAttribute("aria-pressed", "false");
        item.append(make("b", "", String(count)));
        item.addEventListener("click", () => chooseSkill(activeSkill === skill ? null : skill));
      }
      list.append(item);
    }
    byId("skillGroups").append(box);
  }
}

function chooseSkill(skill) {
  activeSkill = skill;
  document.querySelectorAll("button.skill").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.skill === skill));
  });
  drawProjects();

  // On a phone the projects are below the skills, so bring them into view
  if (skill && window.matchMedia("(max-width: 60rem)").matches) {
    byId("projects").scrollIntoView();
  }
}

// ---------- Projects ----------
function drawProjects() {
  const shown = activeSkill ? usedIn(activeSkill) : projects;
  const word = shown.length === 1 ? "project" : "projects";

  byId("filterStatus").textContent = activeSkill
    ? `${shown.length} ${word} with ${activeSkill}`
    : `${shown.length} ${word}`;
  byId("clearFilter").hidden = !activeSkill;

  byId("projectList").replaceChildren(...shown.map((project) => {
    const item = make("li", "project");
    const stack = make("p", "stack");
    project.stack.forEach((skill, index) => {
      if (index) stack.append(", ");
      stack.append(make(skill === activeSkill ? "mark" : "span", "", skill));
    });
    item.append(make("h3", "", project.name), make("p", "", project.text), stack);

    const entries = Object.entries(project.links);
    if (entries.length) {
      const links = make("p", "links");
      for (const [label, url] of entries) {
        const link = make("a", "", label);
        link.href = url;
        link.setAttribute("aria-label", `${label}: ${project.name}`);
        links.append(link);
      }
      item.append(links);
    }
    return item;
  }));
}

byId("clearFilter").addEventListener("click", () => {
  chooseSkill(null);
  byId("projectsHeading").focus();
});

// ---------- Light and dark theme, remembered between visits ----------
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  byId("themeButton").textContent = theme === "dark" ? "Light" : "Dark";
  byId("themeButton").setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
}

function savedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

byId("themeButton").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* storage is off, so just switch */ }
});

// ---------- Phone menu ----------
function setMenu(open) {
  byId("menu").classList.toggle("open", open);
  byId("menuButton").setAttribute("aria-expanded", String(open));
  byId("menuButton").textContent = open ? "Close" : "Menu";
}

byId("menuButton").addEventListener("click", () => setMenu(!byId("menu").classList.contains("open")));
byId("menu").addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

// ---------- Copy email and print ----------
byId("copyButton").addEventListener("click", async () => {
  const button = byId("copyButton");
  try {
    await navigator.clipboard.writeText(byId("email").textContent);
    button.textContent = "Email copied";
  } catch {
    button.textContent = "Couldn't copy. Select the address above";
  }
  setTimeout(() => { button.textContent = "Copy email"; }, 2500);
});

byId("printButton").addEventListener("click", () => {
  chooseSkill(null); // print every project, not a filtered list
  window.print();
});

// ---------- Start ----------
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme() || (prefersDark ? "dark" : "light"));
drawSkills();
drawProjects();
byId("year").textContent = new Date().getFullYear();

/*
  Site content. Edit this file to change what the portfolio shows.

  projects[]  – cards in the "Selected work" bento grid (order matters for the layout)
    repo      – GitHub repo name under your account (used for links and live star counts)
    size      – "xl" (2x2), "tall" (1x2), "wide" (2x1) or "" (1x1)
    art       – illustration key, see ART in main.js: syncer, phone, layers, calendar,
                chain, logs, pipeline, git, network, chat
    cats      – filter ids from filters[] (one card can be in several)
  archive[]   – smaller projects listed under the grid
*/
window.PORTFOLIO = {
  name: "Zahi Chemaly",
  github: "zahichemaly",
  linkedin: "https://www.linkedin.com/in/zahichemaly/",
  githubSince: 2018,

  heroWords: [".NET backends", "Android apps", "developer tools", "cloud pipelines"],

  langColors: {
    "C#": "#3fb950",
    Kotlin: "#a97bff",
    Python: "#3572a5",
    Java: "#b07219",
    TypeScript: "#3178c6",
    PHP: "#7a86b8",
    Ruby: "#cc342d",
    HTML: "#e34c26",
    JavaScript: "#f1e05a",
    Shell: "#89e051",
    PowerShell: "#5391fe",
    Other: "#4a4a55",
  },

  filters: [
    { id: "all", label: "All" },
    { id: "mobile", label: "Mobile" },
    { id: "backend", label: "Backend" },
    { id: "tools", label: "Tools & DevOps" },
    { id: "research", label: "Research" },
  ],

  projects: [
    {
      repo: "playnite-syncer",
      name: "Syncer",
      lang: "C#",
      stars: 1,
      size: "xl",
      art: "syncer",
      cats: ["tools"],
      badge: "v0.1.4 · first public release",
      desc:
        "A Playnite add-on that keeps your game saves in sync across every PC you play on, through your own Google Drive. It pulls the newest saves before a game launches and uploads them the moment you quit.",
      highlights: [
        "Nothing is overwritten silently: local backups before every download, and you pick a side on conflicts",
        "Least-privilege Drive scope, with sign-in tokens encrypted per Windows user",
        "Survives offline play and Playnite closing mid-game",
      ],
      tags: ["C#", ".NET", "Playnite SDK", "Google Drive API", "OAuth 2.0"],
      links: [
        { label: "Download", url: "https://github.com/zahichemaly/playnite-syncer/releases/latest", primary: true },
        { label: "Source", url: "https://github.com/zahichemaly/playnite-syncer" },
      ],
    },
    {
      repo: "myvndb-app",
      name: "MyVNDB",
      lang: "Kotlin",
      stars: 1,
      size: "tall",
      art: "phone",
      cats: ["mobile"],
      desc:
        "An unofficial Android client for the Visual Novel Database. Browse and search titles, then dig into tags, releases, screenshots, staff, characters and voice actors.",
      tags: ["Jetpack Compose", "Material 3", "Ktor", "Koin", "Clean Architecture", "MVI"],
    },
    {
      repo: "SkeletonKit",
      name: "SkeletonKit",
      lang: "C#",
      stars: 0,
      size: "",
      art: "layers",
      cats: ["backend"],
      desc:
        "Reusable building blocks for .NET services: storage, caching, messaging, multi-tenancy and force-update gating, each with swappable providers.",
      tags: [".NET", "MassTransit", "Redis", "MongoDB"],
    },
    {
      repo: "bakamitai-app",
      name: "BakaMitai",
      lang: "Kotlin",
      stars: 0,
      size: "",
      art: "calendar",
      cats: ["mobile"],
      badge: "Rewrite in progress",
      badgeWarm: true,
      desc: "Daily and weekly anime releases at a glance, with a push notification when a bookmarked show drops.",
      tags: ["Compose", "Material 3", "MVI"],
    },
    {
      repo: "healthcare-blockchain-with-semantics",
      name: "Semantic Healthcare Blockchain",
      lang: "Python",
      stars: 5,
      size: "wide",
      art: "chain",
      cats: ["research", "backend"],
      desc:
        "Research into patient records on a permissioned blockchain: one design on Hyperledger Composer, another on Hyperledger Fabric with Java and a GraphDB knowledge graph for semantic queries, deployable across multiple hosts.",
      tags: ["Hyperledger Fabric", "Composer", "GraphDB", "Java", "Docker"],
    },
    {
      repo: "FLogger",
      name: "FLogger",
      lang: "Kotlin",
      stars: 1,
      size: "",
      art: "logs",
      cats: ["mobile", "tools"],
      desc: "Android logging library: date-grouped log files with custom formats and headers, zipped and shipped to Firebase Cloud Storage.",
      tags: ["Android", "Firebase", "Library"],
    },
    {
      repo: "appgallery-connect-azure-task",
      name: "AppGallery Connect Task",
      lang: "TypeScript",
      stars: 0,
      size: "",
      art: "pipeline",
      cats: ["tools", "mobile"],
      desc: "A custom Azure Pipelines task that publishes Android builds straight to Huawei AppGallery Connect.",
      tags: ["Azure Pipelines", "CI/CD"],
    },
    {
      repo: "software-engineering",
      name: "Software Engineering Course",
      lang: "C#",
      stars: 23,
      size: "",
      art: "git",
      cats: ["research"],
      desc: "A hands-on course repo where students learn the real Git workflow: branch, commit, push and open a pull request.",
      tags: ["Git", "Teaching"],
    },
    {
      repo: "network-traffic-in-sdn-environment",
      name: "SDN Traffic Engineering",
      lang: "Python",
      stars: 3,
      size: "",
      art: "network",
      cats: ["research"],
      desc: "Controller scripts that reroute traffic through chosen switches or isolate a misbehaving host, tested on Mininet.",
      tags: ["SDN", "Mininet"],
    },
    {
      repo: "chatbot-for-binge-eating-disorders",
      name: "Binge-Eating Support Bot",
      lang: "Python",
      stars: 3,
      size: "wide",
      art: "chat",
      cats: ["research"],
      desc:
        "A Telegram chatbot built on Rasa that checks in with users, analyses each episode and suggests prevention strategies as “emergency cards”, plus reminders and progress stats.",
      tags: ["Rasa", "NLU", "Telegram"],
    },
  ],

  archive: [
    { repo: "Phonoplayer", name: "Phonoplayer", desc: "Android music player written entirely in Kotlin", lang: "Kotlin" },
    { repo: "swipelayout-demo", name: "SwipeLayout Demo", desc: "Demo app for the SwipeLayout Android library", lang: "Kotlin" },
    { repo: "enumlookups", name: "enumlookups", desc: "Reverse-lookup utility functions for Kotlin enums", lang: "Kotlin" },
    { repo: "eShop", name: "eShop", desc: ".NET sample shop for practising unit testing", lang: "C#" },
    { repo: "RMS", name: "RMS", desc: "An exercise in SOLID and GRASP principles", lang: "C#" },
    { repo: "property-management-system", name: "Property Management", desc: "Angular front end on top of a .NET REST API", lang: "C#" },
    { repo: "docker-samples", name: "docker-samples", desc: "Docker and docker-compose starters", lang: "Java" },
    { repo: "SimpleMusicPlayer", name: "SimpleMusicPlayer", desc: "A simple Android music player in Java", lang: "Java" },
    { repo: "yummy", name: "Yummy", desc: "Ruby on Rails web application", lang: "Ruby" },
  ],
};

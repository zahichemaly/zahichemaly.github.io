/*
  Site content. Edit this file to change what the portfolio shows.

  projects[]  – cards in the "Projects" bento grid (order matters for the layout)
    repo      – GitHub repo name under your account. Stars, language, description,
                topics and homepage are read live from this repo.
    name      – card title
    size      – "xl" (2x2), "tall" (1x2), "wide" (2x1) or "" (1x1)
    art       – illustration key, see ART in main.js: syncer, phone, layers, calendar,
                chain, logs, pipeline, git, network, chat
    cats      – filter ids from filters[] (one card can be in several)
    Optional:
    desc      – your own description. Without it, the card uses the GitHub description.
    tags      – your own tags. Without them, the card uses the GitHub topics.
    lang      – overrides GitHub's primary language (GitHub can pick the wrong one).
    release   – true to show the latest release tag (one extra API call per card).
    badge, badgeWarm, highlights, links – extra card content.
    A repo with a homepage set on GitHub gets a "Website" button automatically.

  hide[]      – repos to leave out of the archive. The archive lists every other
                original public repo that isn't a card, newest push first.
*/
window.PORTFOLIO = {
  name: "Zahi Chemaly",
  github: "zahichemaly",
  linkedin: "https://www.linkedin.com/in/zahichemaly/",
  githubSince: 2018,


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
      size: "xl",
      art: "syncer",
      cats: ["tools"],
      release: true,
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
      size: "tall",
      art: "phone",
      cats: ["mobile"],
      desc:
        "An unofficial Android client for the Visual Novel Database. Browse and search titles and see their tags, releases, screenshots, staff, characters and voice actors.",
      tags: ["Jetpack Compose", "Material 3", "Ktor", "Koin", "Clean Architecture", "MVI"],
    },
    {
      repo: "SkeletonKit",
      name: "SkeletonKit",
      size: "",
      art: "layers",
      cats: ["backend"],
      desc:
        "Reusable .NET components for storage, caching, messaging, multi-tenancy and force-update gating, each with swappable providers.",
      tags: [".NET", "MassTransit", "Redis", "MongoDB"],
    },
    {
      repo: "bakamitai-app",
      name: "BakaMitai",
      size: "",
      art: "calendar",
      cats: ["mobile"],
      badge: "Rewrite in progress",
      badgeWarm: true,
      desc: "Daily and weekly anime release schedules, with a push notification when a bookmarked show has a new episode.",
      tags: ["Compose", "Material 3", "MVI"],
    },
    {
      repo: "healthcare-blockchain-with-semantics",
      name: "Semantic Healthcare Blockchain",
      lang: "Python", // GitHub reports Shell for this repo
      size: "wide",
      art: "chain",
      cats: ["research", "backend"],
      desc:
        "Research on storing patient records on a permissioned blockchain. One version runs on Hyperledger Composer. The other uses Hyperledger Fabric with Java and a GraphDB knowledge graph for semantic queries, and deploys across multiple hosts.",
      tags: ["Hyperledger Fabric", "Composer", "GraphDB", "Java", "Docker"],
    },
    {
      repo: "FLogger",
      name: "FLogger",
      size: "",
      art: "logs",
      cats: ["mobile", "tools"],
      desc: "Android logging library that writes date-grouped log files with custom formats and headers, then zips and uploads them to Firebase Cloud Storage.",
      tags: ["Android", "Firebase", "Library"],
    },
    {
      repo: "appgallery-connect-azure-task",
      name: "AppGallery Connect Task",
      size: "",
      art: "pipeline",
      cats: ["tools", "mobile"],
      desc: "A custom Azure Pipelines task that publishes Android builds straight to Huawei AppGallery Connect.",
      tags: ["Azure Pipelines", "CI/CD"],
    },
    {
      repo: "software-engineering",
      name: "Software Engineering Course",
      size: "",
      art: "git",
      cats: ["research"],
      desc: "Course repo where students practise the Git workflow by branching, committing, pushing and opening a pull request.",
      tags: ["Git", "Teaching"],
    },
    {
      repo: "network-traffic-in-sdn-environment",
      name: "SDN Traffic Engineering",
      size: "",
      art: "network",
      cats: ["research"],
      desc: "Controller scripts that reroute traffic through chosen switches or isolate a misbehaving host, tested on Mininet.",
      tags: ["SDN", "Mininet"],
    },
    {
      repo: "chatbot-for-binge-eating-disorders",
      name: "Binge-Eating Support Bot",
      size: "wide",
      art: "chat",
      cats: ["research"],
      desc:
        "A Telegram chatbot built on Rasa that checks in with users, analyses each episode and suggests prevention strategies as \"emergency cards\", plus reminders and progress stats.",
      tags: ["Rasa", "NLU", "Telegram"],
    },
  ],

  hide: ["zahichemaly", "zahichemaly.github.io", "github-stats", "fake-captive-portal-using-android-phone"],
};

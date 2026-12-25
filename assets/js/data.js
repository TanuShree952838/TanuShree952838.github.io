/* Content for the page. Edit text here; no HTML needed. */
window.DATA = {
  experience: [
    { org: "SabPaisa", tech: [["Microservices","server"],["REST APIs","link"],["AI pipelines","cpu"],["Security · VAPT","shield"]], role: "Full Stack AI Engineer", period: "Apr 2026 – Present · Delhi, hybrid", points: [
      "Architected backend microservices and database schemas for recurring-payment and UPI Autopay integrations.",
      "Added applied AI pipelines to automate payment workflows and operational exception handling.",
      "Led a legacy architecture revamp through REST API refactoring, cutting technical debt and improving transaction throughput.",
      "Resolved critical VAPT findings and enforced banking compliance standards for a secure, highly available platform."] },
    { org: "UnleashX", tech: [["FastAPI","fastapi"],["Docker","docker"],["ElevenLabs","elevenlabs"],["WebSockets","zap"],["Telephony","headset"]], role: "Founding AI Engineer", period: "Jul 2025 – Mar 2026 · Gurugram", points: [
      "Prompted and fine-tuned AI agents to act as virtual employees on production voice calls, with natural human-like replies.",
      "Tuned ElevenLabs voices for stability, similarity and speed; added Devanagari conversion to improve Hindi pronunciation.",
      "Built FastAPI microservices (HTTP and WebSocket gateways) in Docker, plus telephony: incoming calls, dialing, transfers and call termination."] },
    { org: "FRSLabs", tech: [["FastAPI","fastapi"],["MySQL","mysql"],["Redis","redis"],["Docker","docker"],["JWT","lock"]], role: "Full Stack Developer", period: "May 2023 – Jul 2025 · Remote", points: [
      "Led end-to-end development of backend systems and front-end components, from design and architecture to release.",
      "Cut API response times from 30–40 s to under 6 s with async Redis queue optimisations.",
      "Built with FastAPI, MySQL and SQLAlchemy, JWT authentication and Docker; adopted Ruff and reduced errors by about 70%."] },
    { org: "Pibit.ai", tech: [["AWS","amazonwebservices"],["REST APIs","link"],["HITL","user"]], role: "Software Engineer", period: "Nov 2022 – Apr 2023 · Remote", points: [
      "Built REST APIs for policy-data extraction and human-in-the-loop servers.",
      "Deployed services on AWS: Lambda, S3, RDS, API Gateway and DynamoDB."] },
    { org: "Careers360", tech: [["Django","django"],["Elasticsearch","elasticsearch"],["MySQL","mysql"]], role: "Software Developer", period: "Aug 2022 – Oct 2022 · Gurugram", points: [
      "Built web apps and REST APIs with Django REST Framework; scaled search with Elasticsearch and managed MySQL."] },
    { org: "GeeksforGeeks", tech: [["Technical writing","pen"],["Python","python"]], role: "Technical Content Writer (freelance, earlier an intern)", period: "Feb 2021 – Apr 2022", points: [
      "Wrote 70+ technical articles and improved 20+ more; some reached over 1M views and top Google rankings."] }
  ],
  sim: [
    { t: "Input", d: "A request arrives from a user or another system. Nothing is trusted yet: size, type and encoding are checked first." },
    { t: "Sanitise", d: "Text is cleaned and fenced as data, so it can't pose as an instruction to the model." },
    { t: "Generate", d: "The model drafts the answer, plan or action in a strict schema, with limits on length and time." },
    { t: "Verify", d: "Code validates the schema, recomputes numbers and checks claims. A bad reply is retried or replaced by a safe fallback." },
    { t: "Approve", d: "Anything irreversible or external, like sending an email or opening a ticket, waits for a human to approve it.", gate: true }
  ],
  projects: [
    { n: "01", tag: "Education · Gemini", title: "Steplio", icon: "cap", accent: "#34d399", metric: "269 tests", img: "assets/img/steplio-02-teach-first-story.jpg",
      desc: "Free-first visual learning that teaches first, then checks. Story and diagram steps, scenario choices, specific feedback and three hint levels, with Indian English and Hindi voices.",
      stack: "Gemini · Vertex AI · FastAPI · Cloud Run · Firestore", href: "https://github.com/TanuShree952838/steplio", extra: [["Demo video", "https://www.youtube.com/watch?v=grYHX3bBPEc"], ["Live", "https://steplio-945919980205.asia-south1.run.app"]] },
    { n: "02", tag: "Agents · Maps", title: "RAAHI", icon: "pin", accent: "#60a5fa", metric: "Grounded plans", mono: "R",
      desc: "An agentic, grounded Delhi commute planner that retrieves real data before it plans.",
      stack: "Elasticsearch · Gemini", href: "https://github.com/TanuShree952838/raahi" },
    { n: "03", tag: "Consumer AI", title: "CookFlow", icon: "utensils", accent: "#fb923c", metric: "Verified totals", mono: "C",
      desc: "Turns what is in your kitchen, your budget and your time into a timed cooking plan. The backend recomputes every cost, so you see verified totals.",
      stack: "Gemini · FastAPI · Prompt design", href: "https://github.com/TanuShree952838/CookFlow" },
    { n: "04", tag: "Consumer AI", title: "LocaleLore", icon: "compass", accent: "#f472b6", metric: "Budget-checked", mono: "L",
      desc: "A travel planner with local-guide personas: day-by-day itinerary, food spots, an animated walking route, and costs checked against your budget.",
      stack: "Next.js · Prompt engineering", href: "https://github.com/TanuShree952838/LocaleLore" },
    { n: "05", tag: "Agents · Workflow", title: "Support Agent", icon: "headset", accent: "#a78bfa", metric: "Human approval", mono: "S",
      desc: "Gmail to grounded reply, a real Jira ticket and a sent update, all behind one human approval.",
      stack: "LLM agents · Jira · Gmail", href: "https://github.com/TanuShree952838/support-agent" },
    { n: "06", tag: "Mobile · Finance", title: "Personal Finance AI Assistant", icon: "phone", accent: "#fbbf24", metric: "SwiftUI + FastAPI", mono: "F",
      desc: "SwiftUI app with a FastAPI back end: verified sign-in, portfolio and debts APIs, Gemini advice, AI news briefings and push notifications on Cloud Run.",
      stack: "SwiftUI · FastAPI · Firebase · Gemini · Cloud Run" },
    { n: "07", tag: "E-commerce · Django", title: "Eshop", icon: "cart", accent: "#f472b6", metric: "Cart to order", mono: "E",
      desc: "A Django e-commerce website: browse the product catalogue, fill a shopping cart, then send it through an order-confirmation step.",
      stack: "Python · Django", href: "https://github.com/TanuShree952838/Eshop" }
  ],
  stack: [
    // [name, brand svg (assets/img/brands) or null, fallback icon, category, brand colour, level tag, where I use it]
    ["Python", "python", "code", "Backend", "#3776AB", "Core", "FRSLabs, UnleashX, Steplio and most of my back ends"],
    ["FastAPI", "fastapi", "zap", "Backend", "#009688", "Core", "UnleashX gateways, FRSLabs APIs, Steplio"],
    ["Django", "django", "server", "Backend", "#44B78B", "Production", "Careers360 web apps and REST APIs; the Eshop project"],
    ["REST APIs", null, "link", "Backend", "#7c9cff", "Core", "SabPaisa API refactoring; every service I build"],
    ["LLM workflows", null, "cpu", "AI & LLMs", "#a78bfa", "AI", "Steplio, CookFlow, Support Agent"],
    ["Gemini", "googlegemini", "sparkles", "AI & LLMs", "#8E75B2", "AI", "Steplio lessons and answer judging"],
    ["Vertex AI", "googlecloud", "cloud", "AI & LLMs", "#4285F4", "AI", "Steplio runs Gemini through Vertex AI"],
    ["Claude", "claude", "bot", "AI & LLMs", "#D97757", "AI", "AI-assisted development and review"],
    ["RAG", null, "search", "AI & LLMs", "#34d399", "AI", "RAAHI grounding; the Lab retrieval demo"],
    ["MCP tools", null, "plug", "AI & LLMs", "#60a5fa", "AI", "Tool registries for agents"],
    ["Voice AI", "elevenlabs", "mic", "AI & LLMs", "#f472b6", "AI", "UnleashX voice agents (ElevenLabs voices)"],
    ["Evals · Langfuse", null, "activity", "AI & LLMs", "#fbbf24", "AI", "LLM evaluation and tracing"],
    ["TypeScript", "typescript", "code", "Frontend", "#3178C6", "Production", "Typed front ends"],
    ["JavaScript", "javascript", "code", "Frontend", "#F7DF1E", "Core", "Steplio's no-build front end, this site"],
    ["React", "react", "atom", "Frontend", "#61DAFB", "Production", "Web apps at FRSLabs"],
    ["Next.js", "nextdotjs", "grid", "Frontend", "#ffffff", "Project", "LocaleLore"],
    ["SwiftUI", "swift", "phone", "Frontend", "#F05138", "Project", "Personal Finance AI Assistant (iOS)"],
    ["SQL", null, "database", "Data & Cloud", "#60a5fa", "Core", "Schemas and queries across projects"],
    ["PostgreSQL", "postgresql", "database", "Data & Cloud", "#4169E1", "Project", "pgadmin-lite"],
    ["MySQL", "mysql", "database", "Data & Cloud", "#4479A1", "Production", "FRSLabs and Careers360"],
    ["MongoDB", "mongodb", "database", "Data & Cloud", "#47A248", "Familiar", "Document data modelling"],
    ["Redis", "redis", "database", "Data & Cloud", "#FF4438", "Production", "Async queues that cut API latency at FRSLabs"],
    ["Firestore", "firebase", "database", "Data & Cloud", "#FFCA28", "Project", "Steplio shared state, finance app"],
    ["Cloud Run", "googlecloud", "cloud", "Data & Cloud", "#4285F4", "Project", "Steplio and the finance app back end"],
    ["GCP", "googlecloud", "cloud", "Data & Cloud", "#4285F4", "Project", "Cloud Build, Artifact Registry, IAM"],
    ["AWS", "amazonwebservices", "cloud", "Data & Cloud", "#FF9900", "Production", "Pibit.ai: Lambda, S3, RDS, API Gateway"],
    ["Docker", "docker", "layers", "Tools", "#2496ED", "Production", "UnleashX and FRSLabs environments"],
    ["Git", "git", "branch", "Tools", "#F05032", "Core", "Every project"],
    ["GitHub", "github", "github", "Tools", "#ffffff", "Core", "All my repos and this site's hosting"],
    ["CI/CD", null, "rotate", "Tools", "#34d399", "Project", "Cloud Build deploys for Steplio"]
  ],
  notes: [
    { src: "Approach", text: "Keep AI answers accurate by validating output against a schema, recomputing numbers in code, retrying a malformed reply once, and falling back to a safe default." },
    { src: "Steplio", text: "Steplio teaches first then checks. Wrong answers get a specific explanation, the common mistake and three hint levels, with an AI judge comparing the answer to a reference." },
    { src: "Steplio", text: "Steplio security: strict content security policy with no inline scripts, learner text fenced as data in prompts, errors that never leak upstream details, and a daily cap on billed model calls." },
    { src: "Cloud", text: "Deployed on Google Cloud Run in Mumbai with Gemini on Vertex AI, Firestore for shared state, scale to zero, least-privilege service accounts and a monthly budget alert." },
    { src: "Voice", text: "Voice AI agents: multilingual conversational agents with speech, language models and tool calling, with Indian English and Hindi voices and tone presets." },
    { src: "CookFlow", text: "CookFlow budget checks: the model suggests a plan, then the backend independently recalculates every cost and grocery total, and the real numbers win over the model's guess." },
    { src: "Agents", text: "Support Agent: reads Gmail, writes a grounded reply, opens a real Jira ticket and sends an update, but only after a human approves the action." },
    { src: "Finance app", text: "Personal Finance AI Assistant: SwiftUI iOS app and FastAPI backend with Apple Sign-In to Firebase, Gemini advice, AI news pipeline and push notifications on Cloud Run behind API Gateway." },
    { src: "Evaluation", text: "AI evaluation work: rubric writing, model-output review and evals, plus Langfuse tracing for quality and cost." },
    { src: "Contact", text: "Find me on LinkedIn at linkedin.com/in/tanushree--sharma and on GitHub at github.com/TanuShree952838. Based in Gurgaon, India." }
  ]
};

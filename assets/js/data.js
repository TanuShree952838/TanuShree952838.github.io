/* Content for the page. Edit text here; no HTML needed. */
window.DATA = {
  experience: [
    { org: "UnleashX", role: "Voice AI agents", period: "", body: "Built multilingual conversational voice agents: speech, language models and tool calls working together in real conversations." },
    { org: "SabPaisa", role: "Fintech and payment integrations", period: "", body: "Worked on payment integrations and backend microservices where correctness and security come first." },
    { org: "FRSLabs", role: "Full-stack web apps and verification pipelines", period: "", body: "Built web applications and verification pipelines across Python/FastAPI back ends and React/Next.js front ends." },
    { org: "Freelance", role: "AI contributor", period: "", body: "LLM and model-training work: rubric writing, AI evaluation and technical writing." }
  ],
  sim: [
    { t: "Input", d: "A request arrives from a user or another system. Nothing is trusted yet: size, type and encoding are checked first." },
    { t: "Sanitise", d: "Text is cleaned and fenced as data, so it can't pose as an instruction to the model." },
    { t: "Generate", d: "The model drafts the answer, plan or action in a strict schema, with limits on length and time." },
    { t: "Verify", d: "Code validates the schema, recomputes numbers and checks claims. A bad reply is retried or replaced by a safe fallback." },
    { t: "Approve", d: "Anything irreversible or external, like sending an email or opening a ticket, waits for a human to approve it.", gate: true }
  ],
  projects: [
    { n: "01", tag: "Education · Gemini", title: "Steplio", img: "assets/img/steplio-02-teach-first-story.jpg",
      desc: "Free-first visual learning that teaches first, then checks. Story and diagram steps, scenario choices, specific feedback and three hint levels, with Indian English and Hindi voices.",
      stack: "Gemini · Vertex AI · FastAPI · Cloud Run · Firestore", href: "https://github.com/TanuShree952838/steplio", extra: [["Demo video", "https://www.youtube.com/watch?v=grYHX3bBPEc"], ["Live", "https://steplio-945919980205.asia-south1.run.app"]] },
    { n: "02", tag: "Agents · Maps", title: "RAAHI", mono: "R",
      desc: "An agentic, grounded Delhi commute planner that retrieves real data before it plans.",
      stack: "Elasticsearch · Gemini", href: "https://github.com/TanuShree952838/raahi" },
    { n: "03", tag: "Consumer AI", title: "CookFlow", mono: "C",
      desc: "Turns what is in your kitchen, your budget and your time into a timed cooking plan. The backend recomputes every cost, so you see verified totals.",
      stack: "Gemini · FastAPI · Prompt design", href: "https://github.com/TanuShree952838/CookFlow" },
    { n: "04", tag: "Consumer AI", title: "LocaleLore", mono: "L",
      desc: "A travel planner with local-guide personas: day-by-day itinerary, food spots, an animated walking route, and costs checked against your budget.",
      stack: "Next.js · Prompt engineering", href: "https://github.com/TanuShree952838/LocaleLore" },
    { n: "05", tag: "Agents · Workflow", title: "Support Agent", mono: "S",
      desc: "Gmail to grounded reply, a real Jira ticket and a sent update, all behind one human approval.",
      stack: "LLM agents · Jira · Gmail", href: "https://github.com/TanuShree952838/support-agent" },
    { n: "06", tag: "Mobile · Finance", title: "Personal Finance AI Assistant", mono: "F",
      desc: "SwiftUI app with a FastAPI back end: verified sign-in, portfolio and debts APIs, Gemini advice, AI news briefings and push notifications on Cloud Run.",
      stack: "SwiftUI · FastAPI · Firebase · Gemini · Cloud Run" }
  ],
  stack: [
    ["Languages", ["Python", "TypeScript", "JavaScript", "SQL", "Swift"]],
    ["AI and agents", ["LLM workflows", "Gemini · Vertex AI", "Claude", "RAG", "MCP tools", "Voice AI", "Evals · Langfuse"]],
    ["Web and APIs", ["FastAPI", "Django", "React", "Next.js", "SwiftUI", "REST"]],
    ["Data", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firestore"]],
    ["Cloud and workflow", ["Google Cloud Run", "GCP", "AWS", "Docker", "Git", "CI/CD"]]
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

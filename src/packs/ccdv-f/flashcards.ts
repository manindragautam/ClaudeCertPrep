import type { Flashcard } from '../../core/types'

export const ccdvFFlashcards: Flashcard[] = [
  // Apps & Integration (20%)
  {
    id: 'fc-01',
    domainId: 'apps-integration',
    front: 'What are all 5 possible stop_reason values in the Messages API, and when does each occur?',
    frontHint: {
      en: 'Think: normal finish, length limit, custom stop, tool call, safety.',
      hinglish: 'Socho: normal end, token limit, custom stop string, tool call aur safety refusal.',
    },
    back: {
      en: 'end_turn (natural completion), max_tokens (hit max_tokens ceiling—output truncated), stop_sequence (matched stop_sequences), tool_use (Claude needs tool execution), refusal (declined for safety).',
      hinglish:
        'end_turn (poora jawab), max_tokens (limit par output kat gaya), stop_sequence (custom string match hui), tool_use (aapka Python tool run hona hai), refusal (safety policy block).',
    },
    codeSnippet: `if resp.stop_reason == "max_tokens":\n    handle_truncation(resp)`,
    examTip: {
      en: 'Broken JSON on long outputs almost always means stop_reason == "max_tokens".',
      hinglish: 'Lambe JSON outputs toot rahe hon toh sabse pehle stop_reason == "max_tokens" check karein!',
    },
  },
  {
    id: 'fc-02',
    domainId: 'apps-integration',
    front: 'When should you pick Message Batches API vs. Messages Streaming?',
    frontHint: {
      en: 'Compare latency SLA vs. 50% cost reduction.',
      hinglish: 'Real-time speed chahiye ya 24-hour async batch par 50% discount?',
    },
    back: {
      en: 'Streaming: interactive UI / low Time-To-First-Token / avoiding proxy timeouts. Batches: offline bulk jobs (evals, nightly tagging) tolerating up to 24h async SLA at 50% cost discount.',
      hinglish:
        'Streaming interactive chat aur low TTFT ke liye; Batches API offline bulk jobs (nightly tagging, evals) ke liye jahan 24h wait chalega aur 50% cost bachti hai.',
    },
    examTip: {
      en: 'Never pick Batches for real-time chat, and never pick sequential sync loops for 50k overnight jobs.',
      hinglish: 'Real-time chat ke liye Batches kabhi mat chuno; overnight 50k jobs ke liye Batches best hai.',
    },
  },
  {
    id: 'fc-03',
    domainId: 'apps-integration',
    front: 'How do you handle async concurrency in FastAPI with the Anthropic Python SDK?',
    back: {
      en: 'Use anthropic.AsyncAnthropic() with await client.messages.create(...) and asyncio.gather() so the event loop is never blocked.',
      hinglish:
        'FastAPI mein event loop block na ho iske liye anthropic.AsyncAnthropic() + await + asyncio.gather() use karein.',
    },
    codeSnippet: `async_client = anthropic.AsyncAnthropic()\nres = await async_client.messages.create(...)`,
    examTip: {
      en: 'Standard anthropic.Anthropic() blocks async event loops under concurrent FastAPI load.',
      hinglish: 'Async route mein sync Anthropic() use karne se server bottleneck ho jaata hai.',
    },
  },

  // Agents & Workflows (17%)
  {
    id: 'fc-04',
    domainId: 'agents-workflows',
    front: 'Workflow vs. Autonomous Agent: What is the core decision rule?',
    back: {
      en: 'Use Workflows (chaining, routing, parallelization) when steps are predictable and fixed. Use Autonomous Agents (Agent SDK) ONLY when steps cannot be predetermined and depend dynamically on intermediate discoveries.',
      hinglish:
        'Jab steps fixed aur predictable hon toh Workflow use karein (sasta, reliable). Autonomous Agent tabhi use karein jab path dynamic/unknown ho (jaise repo bug dhundhna).',
    },
    examTip: {
      en: 'Anthropic always prefers the simplest pattern that meets accuracy requirements.',
      hinglish: 'Exam mein hamesha simplest reliable pattern ko prefer karein—over-engineering avoid karein.',
    },
  },
  {
    id: 'fc-05',
    domainId: 'agents-workflows',
    front: 'How do PreToolUse and PostToolUse hooks differ in the Claude Agent SDK?',
    back: {
      en: 'PreToolUse runs deterministically BEFORE a tool executes (enforce permissions, block dangerous bash/writes). PostToolUse runs AFTER execution (redact PII, format outputs, log audits).',
      hinglish:
        'PreToolUse tool chalne se PEHLE run hota hai (dangerous commands block karne ke liye). PostToolUse tool chalne ke BAAD run hota hai (PII mask aur audit logging ke liye).',
    },
    examTip: {
      en: 'Prompts are probabilistic; hard safety/compliance rules MUST use deterministic hooks.',
      hinglish: 'Hard rules ke liye hamesha deterministic PreToolUse hook lagayein, sirf system prompt par bharosa mat karein.',
    },
  },
  {
    id: 'fc-06',
    domainId: 'agents-workflows',
    front: 'Why use Subagents for multi-file research instead of doing everything in one parent context?',
    back: {
      en: 'Subagents run in isolated context windows, absorb noisy tool reads/logs, and pass only a concise structured summary back—preventing context bloat and accuracy decay in the orchestrator.',
      hinglish:
        'Subagents alag fresh context mein heavy logs padhte hain aur parent ko sirf crisp summary dete hain—isse main orchestrator ka context clean rehta hai.',
    },
    examTip: {
      en: 'Always pair autonomous loops with max_turns / budget limits to prevent infinite search loops.',
      hinglish: 'Autonomous loop mein max_turns / budget limit lagana kabhi mat bhulein.',
    },
  },

  // Prompt & Context Engineering (15%)
  {
    id: 'fc-07',
    domainId: 'prompt-context',
    front: 'What is the strict prefix order evaluated by Anthropic Prompt Caching?',
    back: {
      en: 'tools -> system -> messages. Put static content first and volatile values (timestamps, user IDs, live queries) AFTER the cache_control breakpoint.',
      hinglish:
        'Prefix order: tools -> system -> messages. Static content upar rakhein aur dynamic timestamps/queries hamesha cache_control breakpoint ke BAAD bhejein.',
    },
    codeSnippet: `"cache_control": {"type": "ephemeral"}  # up to 4 breakpoints`,
    examTip: {
      en: '5-minute default TTL (refreshed on cache hits), optional 1h TTL, min 1024–4096 tokens depending on model.',
      hinglish: 'Default 5-min TTL (hit par refresh hota hai) aur minimum 1024–4096 tokens threshold yaad rakhein.',
    },
  },
  {
    id: 'fc-08',
    domainId: 'prompt-context',
    front: 'Where should long reference documents (20K+ tokens) be placed relative to the user query?',
    back: {
      en: 'Place long <documents> at the TOP of the prompt and put instructions/questions at the BOTTOM. This boosts recall and enables caching the static documents.',
      hinglish:
        'Long <documents> ko prompt ke TOP par aur apna main question/instructions BOTTOM par rakhein—isse recall aur cache reuse dono badhte hain.',
    },
    examTip: {
      en: 'Combine XML delimiters + explicit abstention ("say Not found if absent") to curb RAG hallucinations.',
      hinglish: 'XML tags ke saath "agar context mein na mile toh Not found bolo" add karne se hallucination rukti hai.',
    },
  },
  {
    id: 'fc-09',
    domainId: 'prompt-context',
    front: 'How do you guarantee schema-valid JSON outputs in Python without markdown fence surprises?',
    back: {
      en: 'Use Structured Outputs / forced tool-use schema (tool_choice={"type": "tool", "name": ...}) generated from a Pydantic BaseModel schema.',
      hinglish:
        'Pydantic BaseModel ke JSON schema ke saath Structured Outputs ya forced tool_choice use karein—100% valid JSON milta hai.',
    },
    examTip: {
      en: 'Prose instructions like "JSON only!" alone are still probabilistic.',
      hinglish: 'Sirf "Return JSON only" likhne par kabhi-kabhi markdown fences aa jaati hain; schema forcing best hai.',
    },
  },

  // Model Selection & Optimization (12%)
  {
    id: 'fc-10',
    domainId: 'model-selection',
    front: 'How do Claude Haiku, Sonnet, and Opus differ in workload fit?',
    back: {
      en: 'Haiku: ultra-low latency classification, routing, high-volume extraction. Sonnet: balanced default for production coding, RAG, agents. Opus: frontier reasoning, complex architecture, subtle debugging.',
      hinglish:
        'Haiku: fast routing/classification; Sonnet: balanced production coding & agents; Opus: deep architecture & tricky multi-step reasoning.',
    },
    examTip: {
      en: 'Tiered routing (Haiku triages -> Sonnet/Opus handles hard 15%) cuts cost dramatically.',
      hinglish: 'Haiku se triage aur sirf hard cases Sonnet/Opus par bhejne se 60%+ cost bachti hai.',
    },
  },
  {
    id: 'fc-11',
    domainId: 'model-selection',
    front: 'What two API rules apply when enabling Extended Thinking (thinking={"type": "enabled", "budget_tokens": N})?',
    back: {
      en: '1) max_tokens MUST be strictly greater than budget_tokens (thinking shares max_tokens). 2) Custom temperature is not supported (leave temperature unset/default).',
      hinglish:
        '1) max_tokens hamesha budget_tokens se BADA hona chahiye. 2) Extended Thinking ke saath custom temperature pass nahi kar sakte.',
    },
    examTip: {
      en: 'Only enable Extended Thinking where reasoning depth outweighs added latency and output token billing.',
      hinglish: 'Simple extraction ke liye Extended Thinking off rakhein kyunki thinking tokens output ke rate par bill hote hain.',
    },
  },
  {
    id: 'fc-12',
    domainId: 'model-selection',
    front: 'Why pin exact dated model IDs (e.g. claude-sonnet-4-5-20250929) in production?',
    back: {
      en: 'Prevents unexpected behavioral shifts when newer snapshots launch; upgrades happen deliberately only after passing your golden eval suite.',
      hinglish:
        'Exact dated snapshot pin karne se production prompts achanak break nahi hote—upgrade tabhi karein jab naya snapshot evals pass kar le.',
    },
    examTip: {
      en: 'Always tie model upgrades to an automated regression eval pass.',
      hinglish: 'Model upgrade = golden eval suite re-run!',
    },
  },

  // Tools & MCP (10%)
  {
    id: 'fc-13',
    domainId: 'tools-mcp',
    front: 'What are the 3 MCP primitives and who controls each one?',
    back: {
      en: 'Tools = Model-controlled (Claude decides when to invoke). Resources = Application/Client-controlled (read-only data attached as context). Prompts = User-controlled (explicit slash templates).',
      hinglish:
        'Tools = Model-controlled; Resources = Application/Client-controlled (read-only context); Prompts = User-controlled templates.',
    },
    examTip: {
      en: 'Choose MCP over one-off custom tools when multiple apps/teams need reusable integrations.',
      hinglish: 'Jab ek integration Claude Code + Slack bot + IDE sab mein reuse karni ho, tab MCP best hai.',
    },
  },
  {
    id: 'fc-14',
    domainId: 'tools-mcp',
    front: 'What is the #1 fatal bug in local Python stdio MCP servers?',
    back: {
      en: 'Using print() to stdout! stdio transport uses stdout exclusively for JSON-RPC frames—always send debug logs to sys.stderr or a log file.',
      hinglish:
        'stdio MCP server mein print() se stdout par log likhna! stdout sirf JSON-RPC ke liye hota hai—logs hamesha sys.stderr par bhejein.',
    },
    codeSnippet: `print("debug msg", file=sys.stderr)`,
    examTip: {
      en: 'Use stdio for local single-user processes; Streamable HTTP for remote multi-user services.',
      hinglish: 'Local CLI ke liye stdio aur remote team server ke liye Streamable HTTP choose karein.',
    },
  },
  {
    id: 'fc-15',
    domainId: 'tools-mcp',
    front: 'How should your Python tool loop report a tool execution failure back to Claude?',
    back: {
      en: 'Send a tool_result block with the exact matching tool_use_id, is_error=True, and a clear recovery hint so Claude can fix inputs or fall back.',
      hinglish:
        'Exact matching tool_use_id ke saath tool_result mein is_error=True aur helpful error hint bhejein taaki Claude khud recover kar sake.',
    },
    examTip: {
      en: 'Never skip returning a tool_result for a tool_use_id—the API rejects the next turn with HTTP 400.',
      hinglish: 'tool_use_id ka tool_result miss karne par agle turn mein HTTP 400 error aayega.',
    },
  },

  // Eval, Testing & Debugging (10%)
  {
    id: 'fc-16',
    domainId: 'eval-debugging',
    front: 'What are the 3 evaluation grading strategies and when do you use each?',
    back: {
      en: '1) Code-based (deterministic: JSON schema, pytest, exact match—use first!). 2) Model-graded (LLM-as-a-judge with explicit rubrics for prose/faithfulness). 3) Human review (gold standard & judge calibration).',
      hinglish:
        '1) Code-based (fast & exact—pehle yeh lagayein), 2) Model-graded (rubric ke saath LLM judge), 3) Human review (high-stakes & LLM judge calibration).',
    },
    examTip: {
      en: 'Watch out for position bias in pairwise LLM judges—swap A/B order to check consistency.',
      hinglish: 'Pairwise LLM judge mein A/B order swap karke position bias zaroor check karein.',
    },
  },
  {
    id: 'fc-17',
    domainId: 'eval-debugging',
    front: 'How do you isolate an integration/transport fault from a model output fault?',
    back: {
      en: 'Inspect HTTP status, payload schema, and stop_reason first. 400 missing tool_result or JSON cut off by stop_reason == "max_tokens" are code bugs; hallucinations with clean context are prompt/grounding bugs.',
      hinglish:
        'Pehle HTTP status, payload aur stop_reason dekhein: 400 errors ya max_tokens truncation Python integration bugs hain; clean context ke baad bhi galat fact aana prompt/grounding issue hai.',
    },
    examTip: {
      en: 'Never tune prompts to fix a Python loop bug or token truncation!',
      hinglish: 'Code/truncation bugs ko prompt badal kar fix karne ki koshish mat karein.',
    },
  },
  {
    id: 'fc-18',
    domainId: 'eval-debugging',
    front: 'What belongs in a high-value golden evaluation dataset?',
    back: {
      en: 'Representative production queries PLUS edge cases, malformed inputs, long contexts, and adversarial prompts—never just a few easy happy-path cases.',
      hinglish:
        'Real production distribution + hard edge cases + malformed/adversarial inputs—sirf easy happy-path cases nahi.',
    },
    examTip: {
      en: 'Always run the unchanged golden dataset before and after every prompt or model change.',
      hinglish: 'Prompt ya model badalne se pehle aur baad mein same golden dataset run karein.',
    },
  },

  // Claude Code (8%)
  {
    id: 'fc-19',
    domainId: 'claude-code',
    front: 'Where do team-shared vs. personal Claude Code settings and MCP servers live?',
    back: {
      en: '.claude/settings.json (committed: team hooks/allowlists), .claude/settings.local.json (gitignored: personal overrides), ~/.claude/settings.json (global user), .mcp.json (committed shared MCP servers).',
      hinglish:
        '.claude/settings.json (Git committed team rules), .claude/settings.local.json (gitignored personal), ~/.claude/settings.json (global user), .mcp.json (shared repo MCP servers).',
    },
    examTip: {
      en: 'Never commit secrets in .claude/settings.json or CLAUDE.md.',
      hinglish: 'Secrets ko kabhi Git-committed settings.json ya CLAUDE.md mein mat rakhein.',
    },
  },
  {
    id: 'fc-20',
    domainId: 'claude-code',
    front: 'When do you use /clear vs. /compact in Claude Code?',
    back: {
      en: '/clear resets context completely when switching to an unrelated task. /compact summarizes and compresses history so you can continue the SAME long task without hitting context limits.',
      hinglish:
        'Naya unrelated task start karne par /clear use karein; wahi lamba task continue karne ke liye /compact chalayein.',
    },
    examTip: {
      en: 'In CI/CD pipelines, run headless mode with: claude -p "prompt" --output-format json.',
      hinglish: 'CI/CD automation ke liye headless flag `claude -p "..." --output-format json` yaad rakhein.',
    },
  },
  {
    id: 'fc-21',
    domainId: 'claude-code',
    front: 'How do Claude Code Skills (.claude/skills/) differ from Subagents (.claude/agents/)?',
    back: {
      en: 'Skills load reusable procedural workflows/instructions into the active session on demand; Subagents run delegated tasks inside an isolated context window and return a summary.',
      hinglish:
        'Skills current session mein reusable instructions load karti hain; Subagents alag isolated context window mein kaam karke summary wapas dete hain.',
    },
    examTip: {
      en: 'Keep CLAUDE.md concise with exact test/lint commands and key conventions.',
      hinglish: 'CLAUDE.md ko short aur actionable rakhein (exact pytest/ruff commands ke saath).',
    },
  },

  // Security & Safety (8%)
  {
    id: 'fc-22',
    domainId: 'security-safety',
    front: 'What 3 layers form Defense-in-Depth against Indirect Prompt Injection?',
    back: {
      en: '1) Delimit untrusted data (<untrusted_email>) as data only, 2) Least-privilege tools (read-only/scoped), 3) Deterministic PreToolUse / human approval gates before side effects.',
      hinglish:
        '1) Untrusted data ko XML tag mein delimit karo, 2) Tools ko least-privilege do, 3) Side effects (email/delete) se pehle deterministic PreToolUse / human approval lagao.',
    },
    examTip: {
      en: 'Prompt instructions or temperature=0 alone CANNOT guarantee immunity from indirect injection.',
      hinglish: 'Sirf prompt ya temperature=0 se indirect prompt injection 100% nahi rukti.',
    },
  },
  {
    id: 'fc-23',
    domainId: 'security-safety',
    front: 'How must multi-tenant RAG enforce tenant isolation?',
    back: {
      en: 'Inject the verified tenant_id from server-side auth context into vector/DB filters deterministically—NEVER let Claude pass or override tenant_id.',
      hinglish:
        'Authenticated user ka tenant_id backend code mein force karein—model ko tenant_id control kabhi mat dein.',
    },
    examTip: {
      en: 'Authorization boundaries belong in backend code, never inside prompts.',
      hinglish: 'Access control aur tenant isolation hamesha backend code mein enforce hota hai.',
    },
  },
  {
    id: 'fc-24',
    domainId: 'security-safety',
    front: 'What security practices protect secrets, databases, and execution environments in Claude apps?',
    back: {
      en: 'Store ANTHROPIC_API_KEY in env/secret manager; scrub x-api-key and PII from logs; use read-only DB roles + parameterized SQL; never pass LLM code to raw eval() or shell=True.',
      hinglish:
        'API key env/secret manager mein rakhein, logs se headers/PII scrub karein, read-only DB + parameterized SQL use karein, aur raw eval()/shell=True se bachein.',
    },
    examTip: {
      en: 'Treat all model-generated SQL/code as untrusted input until validated or sandboxed.',
      hinglish: 'Model ke generated code ya SQL ko hamesha untrusted input maankar validate/sandbox karein.',
    },
  },
  {
    id: 'fc-25',
    domainId: 'apps-integration',
    front: 'When should you use the Files API vs. sending base64 payloads inline every turn?',
    back: {
      en: 'Use the Files API when reusing large PDFs/CSVs across multiple turns or with the code_execution tool—upload once to get a file_id and avoid repeated payload uploads.',
      hinglish:
        'Jab badi PDFs/CSVs multiple turns ya code_execution mein baar-baar chahiye hon, tab Files API se ek baar upload karke file_id reuse karein.',
    },
    examTip: {
      en: 'Choose Bedrock/Vertex AI for cloud IAM/VPC residency, or 1P API for earliest access to newest features.',
      hinglish: 'AWS/GCP IAM/VPC compliance ho toh Bedrock/Vertex AI; newest features ke liye 1P API.',
    },
  },
  {
    id: 'fc-26',
    domainId: 'agents-workflows',
    front: 'How do you handle Parallel Tool Calling (multiple tool_use blocks in one assistant turn)?',
    back: {
      en: 'Execute all emitted tool_use blocks (ideally concurrently with asyncio.gather) and send ALL matching tool_result blocks back inside a single user message.',
      hinglish:
        'Ek turn mein aaye saare tool_use blocks ko concurrently run karke sabke matching tool_result blocks ek hi user message mein wapas bhejein.',
    },
    examTip: {
      en: 'Missing even one tool_use_id in the immediately following user message triggers HTTP 400.',
      hinglish: 'Ek bhi tool_use_id miss hua toh agle turn par HTTP 400 error aayega.',
    },
  },
  {
    id: 'fc-27',
    domainId: 'prompt-context',
    front: 'Full-context prompting vs. Hybrid RAG: When do you pick each?',
    back: {
      en: 'Use Full-context + Prompt Caching when the corpus fits easily in context and updates infrequently. Use Hybrid RAG (BM25 + vector embeddings) for huge, fast-changing corpora or exact error-code lookup.',
      hinglish:
        'Chhote stable corpus ke liye Full-context + Prompt Caching best hai; lakho live docs ya exact error codes ke liye Hybrid RAG (BM25 + vector) use karein.',
    },
    examTip: {
      en: 'Never build complex chunking/vector pipelines for a single 35-page manual!',
      hinglish: 'Ek 35-page handbook ke liye heavy vector RAG banana over-engineering hai.',
    },
  },
  {
    id: 'fc-28',
    domainId: 'model-selection',
    front: 'What are Rolling / Layered Cache Breakpoints and Effort Levels?',
    back: {
      en: 'Layered/rolling breakpoints keep static tools/system cached while moving a checkpoint at the end of the latest conversation turn. Effort levels (low/medium/high) let you scale reasoning compute per turn without changing model IDs.',
      hinglish:
        'Rolling breakpoints static prefix ke saath latest conversation turn ko cache karte hain; Effort levels (low/medium/high) bina model badle reasoning compute adjust karte hain.',
    },
    examTip: {
      en: 'Up to 4 cache_control breakpoints are allowed per Messages API request.',
      hinglish: 'Ek request mein maximum 4 cache_control breakpoints allowed hote hain.',
    },
  },
  {
    id: 'fc-29',
    domainId: 'tools-mcp',
    front: 'In MCP Advanced Topics, what do Sampling and Roots mean?',
    back: {
      en: 'Sampling allows an MCP server to request an LLM completion safely via the host client. Roots let the client declare allowed filesystem/workspace URI boundaries to the server.',
      hinglish:
        'MCP Sampling mein server client ke through LLM completion maangta hai; Roots mein client server ko allowed workspace directories batata hai.',
    },
    examTip: {
      en: 'Use strict: true on tool definitions to guarantee parameter schema compliance via constrained decoding.',
      hinglish: 'Tool params mein strict schema adherence ke liye strict: true use karein.',
    },
  },
  {
    id: 'fc-30',
    domainId: 'eval-debugging',
    front: 'How do the 3 CI/CD Evaluation Tiers work in production?',
    back: {
      en: '1) Fast PR smoke evals on GitHub Actions, 2) Full golden regression suite via Message Batches API (50% off), 3) Nightly sampling of live production traffic to catch drift.',
      hinglish:
        '1) GitHub PR par fast smoke eval, 2) Full suite Message Batches API par (50% sasta), 3) Live drift pakadne ke liye nightly traffic sampling.',
    },
    examTip: {
      en: 'Know the Exam Guide failure modes: under-acting, context loss, format drift, hallucination, and refusal.',
      hinglish: 'Exam failure modes yaad rakhein: under-acting, context loss, format drift, hallucination, refusal.',
    },
  },
]

import type { Question } from '../../core/types'

export const questionsPart5: Question[] = [
  {
    id: 'ccdvf-q73',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'Your Python workflow allows users to upload a 12 MB CSV dataset and run multiple follow-up analysis turns with Anthropic’s code_execution tool. Re-encoding and sending the entire 12 MB payload in every API turn causes latency spikes and duplicate upload overhead. Which Anthropic capability solves this cleanly?',
    options: [
      { id: 'a', text: 'Upload the dataset once via the Files API to obtain a file_id, then reference that file_id across turns and inside code_execution' },
      { id: 'b', text: 'Paste the raw 12 MB CSV inside stop_sequences' },
      { id: 'c', text: 'Split the CSV across 500 system prompt strings' },
      { id: 'd', text: 'Convert the CSV into a PNG screenshot on every turn' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Upload once, reuse a file identifier across turns and tools.',
      hinglish: 'Files API se file ek baar upload karke uska file_id har turn aur code_execution mein reuse karein.',
    },
    explanation: {
      en: 'The Files API lets you upload documents and datasets once, receive a stable file_id, and attach that file_id across subsequent Messages API turns and code_execution sessions without repeated large uploads.',
      hinglish:
        'Files API se aap badi files ek baar upload karke file_id le sakte hain aur baar-baar turns ya code_execution mein reuse kar sakte hain—har turn par 12 MB upload nahi karna padta.',
    },
    whyWrongSummary: {
      en: 'stop_sequences, system-prompt splitting, and PNG conversion break data integrity and add latency.',
      hinglish: 'stop_sequences ya PNG screenshots se structured CSV analysis nahi ho sakti.',
    },
    tags: ['files-api', 'code-execution', 'multimodal'],
  },
  {
    id: 'ccdvf-q74',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'An enterprise healthcare team must keep all inference traffic inside its AWS VPC using existing AWS IAM roles and consolidated AWS billing, rather than sending traffic to Anthropic’s first-party endpoint. Which deployment option fits best?',
    options: [
      { id: 'a', text: 'Claude on Amazon Bedrock' },
      { id: 'b', text: 'Embedding a first-party Admin key inside the frontend browser app' },
      { id: 'c', text: 'Running Claude Code manually on a developer laptop for every hospital patient' },
      { id: 'd', text: 'Sending requests over unencrypted HTTP to a third-party forum' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Match AWS IAM/VPC compliance requirements to the corresponding cloud runtime.',
      hinglish: 'AWS VPC, IAM roles aur AWS billing ke liye kaunsa Claude runtime bana hai?',
    },
    explanation: {
      en: 'Amazon Bedrock (and Google Cloud Vertex AI for GCP shops) provides enterprise cloud IAM integration, private VPC networking, and cloud-consolidated billing while running official Claude models.',
      hinglish:
        'AWS VPC, IAM roles aur consolidated AWS billing compliance ke liye Amazon Bedrock (aur GCP ke liye Vertex AI) sahi choice hai.',
    },
    whyWrongSummary: {
      en: 'Frontend admin keys and manual CLI workflows violate security and scalability requirements.',
      hinglish: 'Frontend mein Admin key daalna aur manual CLI chalana unsafe aur unscalable hai.',
    },
    tags: ['bedrock', 'vertex-ai', 'deployment'],
  },
  {
    id: 'ccdvf-q75',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'A startup wants to launch an autonomous data-analysis agent quickly with isolated sandboxed code execution, managed session state, and an event stream—without building and maintaining their own container orchestration or agent loop harness. Which option matches best?',
    options: [
      { id: 'a', text: 'Claude Managed Agents' },
      { id: 'b', text: 'Writing a raw socket server in C from scratch' },
      { id: 'c', text: 'Running subprocess.run(..., shell=True) on the web API server' },
      { id: 'd', text: 'Using Message Batches API for interactive real-time streaming' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Anthropic offers a hosted sandboxed runtime + event stream alongside the self-hosted Agent SDK.',
      hinglish: 'Zero-ops sandboxed agent execution aur event stream ke liye Anthropic ka managed runtime kaunsa hai?',
    },
    explanation: {
      en: 'Claude Managed Agents provides Anthropic-hosted sandboxed runtime environments, loop orchestration, and an event stream—eliminating custom container/harness ops when you do not require a self-hosted VPC loop.',
      hinglish:
        'Claude Managed Agents built-in sandboxed runtime, session state aur event stream deta hai taaki aapko apna custom agent container harness maintain na karna pade.',
    },
    whyWrongSummary: {
      en: 'Running shell=True on the API server is unsafe; Batches is 24h async.',
      hinglish: 'Web server par shell=True unsafe hai aur Batches interactive streaming ke liye nahi hai.',
    },
    tags: ['managed-agents', 'runtime-selection'],
  },
  {
    id: 'ccdvf-q76',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'During a single turn with `stop_reason == "tool_use"`, Claude emits THREE separate `tool_use` blocks (`get_weather`, `get_news`, `get_stock`). How must your Python agent respond on the next API turn?',
    options: [
      { id: 'a', text: 'Execute all three (preferably concurrently via asyncio.gather) and return ALL three tool_result blocks inside a single user message' },
      { id: 'b', text: 'Execute only the first tool_use block and ignore the other two IDs' },
      { id: 'c', text: 'Send three separate user messages back-to-back without assistant turns in between' },
      { id: 'd', text: 'Change stop_reason to "end_turn" locally' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Every tool_use_id in the assistant message must have a matching tool_result in the immediately following user message.',
      hinglish: 'Ek hi turn ke teeno tool_use IDs ko concurrently chalakar unke tool_results ek hi user message mein bhejein.',
    },
    explanation: {
      en: 'Parallel tool calling returns multiple tool_use blocks in one assistant response. Your Python app should execute them concurrently and append ONE user message containing all matching tool_result blocks (one per tool_use_id).',
      hinglish:
        'Parallel tool calling mein ek turn mein multiple tool_use blocks aate hain—unhe concurrently run karke sabhi matching tool_result blocks ek hi user message mein wapas bhejna zaroori hai.',
    },
    whyWrongSummary: {
      en: 'Ignoring tool_use_ids or sending consecutive user turns causes an HTTP 400 InvalidRequestError.',
      hinglish: 'Kisi tool_use_id ko skip karne ya lagatar user messages bhejne par 400 error aata hai.',
    },
    tags: ['parallel-tool-use', 'tool_result'],
  },
  {
    id: 'ccdvf-q77',
    domainId: 'prompt-context',
    difficulty: 'scenario',
    questionText:
      'Your internal HR bot answers questions over a single 35-page employee handbook (~18,000 tokens) that updates only once a quarter. Which knowledge architecture gives the highest accuracy with the lowest engineering complexity and low per-query cost?',
    options: [
      { id: 'a', text: 'Full-context prompting (place the 18K-token handbook in a cached <document> prefix with Prompt Caching) instead of building a vector RAG pipeline' },
      { id: 'b', text: 'Build a distributed multi-cluster vector DB + BM25 reranker for 35 pages' },
      { id: 'c', text: 'Fine-tune a custom LLM from scratch every night' },
      { id: 'd', text: 'Truncate the handbook to 500 tokens' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'When the entire corpus easily fits inside the context window and rarely changes, caching beats chunking.',
      hinglish: '18,000 tokens toh context window mein aaram se fit hota hai aur quarter mein ek baar badalta hai—Prompt Caching ke saath full-context best hai!',
    },
    explanation: {
      en: 'The Exam Guide highlights full-context vs. retrieval trade-offs: when a stable corpus easily fits in context (18K tokens), full-context + Prompt Caching avoids chunking/retrieval misses and slashes repeated input costs by up to 90%.',
      hinglish:
        'Jab stable corpus context window mein fit ho (18K tokens), tab RAG chunking ke bajaye Full-Context + Prompt Caching zyada accurate, simple aur 90% tak sasta rehta hai.',
    },
    whyWrongSummary: {
      en: 'Distributed RAG adds unnecessary chunking failure modes for a 35-page doc; truncating loses policy details.',
      hinglish: '35 pages ke liye distributed RAG overkill hai aur truncate karne se policy details chhoot jayengi.',
    },
    tags: ['full-context-vs-rag', 'prompt-caching'],
  },
  {
    id: 'ccdvf-q78',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'In a large enterprise RAG system indexing 500,000 support tickets containing exact error codes (e.g., `ERR_AUTH_4091`) alongside natural-language symptoms, vector embeddings alone miss exact error-code matches. Which retrieval architecture fixes this?',
    options: [
      { id: 'a', text: 'Hybrid Search combining BM25 lexical/keyword search with semantic vector search (plus optional reranking)' },
      { id: 'b', text: 'Lowering max_tokens to 50' },
      { id: 'c', text: 'Increasing temperature to 1.0 during retrieval' },
      { id: 'd', text: 'Putting all 500,000 tickets into a single system prompt' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Combine exact keyword matching (BM25) with semantic embeddings.',
      hinglish: 'Exact error codes ke liye BM25 lexical search aur semantic meaning ke liye vector search ko combine karein.',
    },
    explanation: {
      en: 'Hybrid RAG pairs BM25 lexical search (strong on exact error codes, IDs, and rare terms) with dense vector embeddings (strong on paraphrased intent), yielding much higher recall than either alone.',
      hinglish:
        'Hybrid RAG mein BM25 exact error codes/IDs pakadta hai aur vector embeddings semantic meaning—dono milkar highest retrieval accuracy dete hain.',
    },
    whyWrongSummary: {
      en: '500k tickets cannot fit in one prompt; temperature and max_tokens do not fix vector retrieval misses.',
      hinglish: '5 lakh tickets ek prompt mein nahi aa sakte aur temperature retrieval nahi sudharta.',
    },
    tags: ['rag', 'bm25', 'hybrid-search'],
  },
  {
    id: 'ccdvf-q79',
    domainId: 'model-selection',
    difficulty: 'intermediate',
    questionText:
      'In a long-running multi-turn Python agent session (20+ turns), how do layered / rolling cache breakpoints help control cost?',
    options: [
      { id: 'a', text: 'Keep static breakpoints on tools/system, and advance a rolling cache_control breakpoint near the latest stable conversation turn so prior turns remain cached' },
      { id: 'b', text: 'Delete the system prompt after turn 2' },
      { id: 'c', text: 'Disable caching completely after turn 1' },
      { id: 'd', text: 'Place 50 cache_control breakpoints on every word' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Remember the max 4 breakpoints rule and how multi-turn prefixes grow.',
      hinglish: 'Static tools/system par fixed breakpoints rakhein aur conversation history ke latest turn par rolling breakpoint move karein.',
    },
    explanation: {
      en: 'With up to 4 cache_control breakpoints allowed, placing static breakpoints on tools/system and a rolling breakpoint at the end of the previous conversation turn ensures each new turn reads almost the entire history from cache.',
      hinglish:
        'Up to 4 breakpoints ke saath static tools/system par base cache aur har turn ke end par rolling breakpoint rakhne se poori pichhli conversation cache hit hoti hai.',
    },
    whyWrongSummary: {
      en: 'Deleting the system prompt drops rules; 50 breakpoints exceeds the API limit of 4.',
      hinglish: '50 breakpoints allowed nahi hain (limit 4 hai) aur system prompt delete nahi kar sakte.',
    },
    tags: ['prompt-caching', 'rolling-breakpoints', 'cost-optimization'],
  },
  {
    id: 'ccdvf-q80',
    domainId: 'model-selection',
    difficulty: 'foundational',
    questionText:
      'What is the advantage of configuring model `effort` levels (e.g., low, medium, high) / adaptive thinking on supported Claude models?',
    options: [
      { id: 'a', text: 'It lets you dial reasoning compute down for simple/fast turns and up for hard planning without changing model IDs' },
      { id: 'b', text: 'It bypasses max_tokens limits completely' },
      { id: 'c', text: 'It disables all safety policies at high effort' },
      { id: 'd', text: 'It turns Python code into C++ automatically' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Tune reasoning spend and latency per request complexity.',
      hinglish: 'Same model par simple turns ke liye low effort aur hard planning ke liye high effort set kar sakte hain.',
    },
    explanation: {
      en: 'Effort levels and adaptive thinking allow dynamic control over how much internal reasoning compute Claude spends per call—saving latency and tokens on routine steps while scaling up for complex logic.',
      hinglish:
        'Effort levels aur adaptive thinking se aap bina model change kiye easy tasks par kam tokens/latency aur hard tasks par deep reasoning allocate kar sakte hain.',
    },
    whyWrongSummary: {
      en: 'Effort does not bypass max_tokens or safety policies.',
      hinglish: 'Effort settings max_tokens ya safety guardrails bypass nahi kartin.',
    },
    tags: ['effort', 'adaptive-thinking', 'optimization'],
  },
  {
    id: 'ccdvf-q81',
    domainId: 'tools-mcp',
    difficulty: 'intermediate',
    questionText:
      'In an advanced MCP architecture, what is the purpose of **MCP Sampling** vs. **MCP Roots**?',
    options: [
      { id: 'a', text: 'Sampling lets an MCP server request an LLM completion through the client; Roots lets the client declare allowed filesystem/workspace URI boundaries to the server' },
      { id: 'b', text: 'Sampling sets LLM temperature to 1.0; Roots runs `sudo rm -rf /`' },
      { id: 'c', text: 'Both are SQL database indexing commands' },
      { id: 'd', text: 'Sampling replaces JSON-RPC with XML' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think: server-initiated LLM call via client (Sampling) vs. client-scoped workspace paths (Roots).',
      hinglish: 'Sampling = server client ke through LLM completion maangta hai; Roots = client server ko allowed workspace directories batata hai.',
    },
    explanation: {
      en: 'In MCP: Sampling enables server-initiated agentic/LLM sub-completions routed safely through the host client (keeping user approval/keys on the client), while Roots communicate which workspace directories/URIs the server should operate within.',
      hinglish:
        'MCP Sampling mein server client ke zariye LLM completion maang sakta hai (API key client ke paas hi rehti hai), aur Roots mein client server ko batata hai ki kin workspace directories par kaam karna hai.',
    },
    whyWrongSummary: {
      en: 'Neither is a temperature setting, destructive shell command, or SQL index.',
      hinglish: 'Yeh temperature ya SQL commands nahi hain.',
    },
    tags: ['mcp-advanced', 'sampling', 'roots'],
  },
  {
    id: 'ccdvf-q82',
    domainId: 'eval-debugging',
    difficulty: 'scenario',
    questionText:
      'Following Claude Academy’s production evaluation playbook, how should a Python team structure evals across GitHub PRs, full regression suites, and live production traffic?',
    options: [
      { id: 'a', text: 'Run fast deterministic/smoke evals on every GitHub PR, run the full golden suite asynchronously via Message Batches API, and sample live production traffic nightly to detect drift' },
      { id: 'b', text: 'Block every 1-line PR for 6 hours running 50,000 synchronous Opus judge calls' },
      { id: 'c', text: 'Never run evals in CI; only ask users if they noticed bugs once a year' },
      { id: 'd', text: 'Run evals only on training data from 2022' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Balance fast PR feedback, cost-effective full coverage via Batches, and ongoing drift monitoring.',
      hinglish: 'PR par fast smoke eval, full suite Message Batches API par (50% off), aur live drift pakadne ke liye nightly production sampling.',
    },
    explanation: {
      en: 'Tiered CI/CD evaluation keeps developer velocity high: fast PR smoke checks catch obvious breaks immediately, Message Batches API runs comprehensive suites at 50% lower cost, and nightly sampling of live production traffic detects distribution drift.',
      hinglish:
        '3-tier eval workflow best hai: PR par fast smoke eval, full regression suite Message Batches API par (50% sasta), aur nightly live-traffic sampling se drift check.',
    },
    whyWrongSummary: {
      en: '6-hour synchronous PR blocks stall engineering; skipping CI or drift monitoring misses regressions.',
      hinglish: '6-hour synchronous PR checks engineering rok dete hain aur bina CI/monitoring ke regressions miss hoti hain.',
    },
    tags: ['evals', 'ci-cd', 'batch-api', 'drift'],
  },
  {
    id: 'ccdvf-q83',
    domainId: 'claude-code',
    difficulty: 'intermediate',
    questionText:
      'When authoring a reusable Claude Code Skill in `.claude/skills/deploy-check/SKILL.md`, why does Anthropic structure Skills with YAML frontmatter (`name`, `description`, `allowed-tools`) and separate reference files?',
    options: [
      { id: 'a', text: 'Progressive disclosure: Claude loads only lightweight frontmatter metadata at startup and reads full instructions/files on demand only when relevant, saving context tokens' },
      { id: 'b', text: 'Because Claude Code cannot read Markdown headings without YAML' },
      { id: 'c', text: 'To upload your repository automatically to public GitHub' },
      { id: 'd', text: 'To bypass PreToolUse hooks' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think about keeping startup context lean when a repo has 15+ Skills.',
      hinglish: 'Progressive disclosure se startup par sirf short metadata load hota hai—poori Skill tabhi load hoti hai jab task se match kare.',
    },
    explanation: {
      en: 'Progressive disclosure keeps context clean: Claude sees Skill metadata (`name`, `description`) upfront and loads the full `SKILL.md` body and supporting scripts/docs only when triggered, while `allowed-tools` scopes tool permissions.',
      hinglish:
        'Progressive disclosure se startup par context heavy nahi hota—sirf metadata load hota hai aur poori Skill tabhi load hoti hai jab zaroorat ho.',
    },
    whyWrongSummary: {
      en: 'Skills do not upload code to GitHub or bypass deterministic hooks.',
      hinglish: 'Skills code upload nahi kartin aur hooks bypass nahi kartin.',
    },
    tags: ['claude-code', 'skills', 'progressive-disclosure'],
  },
  {
    id: 'ccdvf-q84',
    domainId: 'security-safety',
    difficulty: 'intermediate',
    questionText:
      'What is the difference between a Workspace-scoped API key and an Organization Admin API key in Anthropic’s platform, and how should they be separated?',
    options: [
      { id: 'a', text: 'Workspace-scoped keys run inference inside separate dev/staging/prod environments; Admin keys manage org members, workspaces, and billing—and must NEVER be placed inside application runtimes' },
      { id: 'b', text: 'Admin keys make Claude Haiku run 10x faster in production web apps' },
      { id: 'c', text: 'Both keys should be shared in a single plaintext `.env` committed to Git' },
      { id: 'd', text: 'Workspace keys cannot call the Messages API' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Separate runtime inference credentials from organization administration credentials, and isolate dev/staging/prod.',
      hinglish: 'Runtime apps ke liye Workspace-scoped keys (dev/staging/prod alag-alag) use karein; Admin key kabhi app runtime mein mat rakhein.',
    },
    explanation: {
      en: 'Anthropic separates Workspace-scoped keys (used per environment—dev, staging, prod—for Messages/Batches/Files calls) from Admin keys (for provisioning workspaces/members/usage audits). Using per-environment workspace keys limits blast radius and enables clean key rotation.',
      hinglish:
        'Workspace-scoped keys dev/staging/prod apps mein inference chalati hain (alag environments ke liye alag keys), jabki Admin keys sirf org/billing administration ke liye hoti hain aur app runtime mein kabhi nahi jaatin.',
    },
    whyWrongSummary: {
      en: 'Admin keys do not speed up inference; committing keys to Git is a security incident.',
      hinglish: 'Admin key se inference fast nahi hoti aur Git mein keys commit karna dangerous hai.',
    },
    tags: ['api-keys', 'workspace-keys', 'admin-keys', 'security'],
  },
]

import type { Domain } from '../../core/types'

export const domainsPart1: Domain[] = [
  {
    id: 'apps-integration',
    order: 1,
    name: 'Applications and Integration',
    shortName: 'Apps & Integration',
    weightPercent: 20,
    summary: {
      en: 'Core Anthropic Python SDK mechanics: Messages API, stop_reason handling, streaming, Message Batches API, multimodal inputs, and production error resilience.',
      hinglish:
        'Anthropic Python SDK ke core mechanics: Messages API, stop_reason handle karna, streaming, Message Batches API, multimodal inputs (images/PDFs), aur production mein rate-limit/retry resilience.',
    },
    academyCourses: [
      { label: 'Claude Platform 101', url: 'https://academy.claude.com/courses/claude-platform-101' },
      { label: 'Building with the Claude API', url: 'https://academy.claude.com/courses/building-with-the-claude-api' },
    ],
    keySkills: [
      {
        en: 'Use client.messages.create() with system prompts, alternating user/assistant turns, and required max_tokens',
        hinglish: 'client.messages.create() ko system prompt, alternating user/assistant turns aur required max_tokens ke saath use karna',
      },
      {
        en: 'Inspect stop_reason (end_turn, max_tokens, tool_use, stop_sequence, refusal) to drive control flow',
        hinglish: 'stop_reason (end_turn, max_tokens, tool_use, stop_sequence, refusal) check karke application ka next step decide karna',
      },
      {
        en: 'Choose between real-time streaming vs. asynchronous Message Batches API (50% cost savings)',
        hinglish: 'Real-time streaming aur async Message Batches API (50% sasta, up to 24h SLA) ke beech sahi choice banana',
      },
      {
        en: 'Implement exponential backoff with jitter for 429/529 errors and secure ANTHROPIC_API_KEY handling',
        hinglish: '429 rate-limit / 529 overloaded errors ke liye exponential backoff + jitter aur ANTHROPIC_API_KEY ko env variables mein safe rakhna',
      },
    ],
    studySections: [
      {
        id: 'apps-messages-api',
        title: {
          en: '1. Messages API Anatomy & stop_reason Handling',
          hinglish: '1. Messages API Anatomy aur stop_reason Handling',
        },
        explanation: {
          en: 'Every call to client.messages.create() is stateless—you must send the conversation history in messages[]. Notice that max_tokens is strictly required, system instructions belong in the top-level system parameter (not inside messages), and your code should always branch on response.stop_reason rather than assuming generation finished cleanly.',
          hinglish:
            'client.messages.create() har call mein stateless hota hai—isliye aapko poori conversation history messages[] list mein bhejni padti hai. Dhyan dein ki max_tokens mandatory hai, system instructions top-level system parameter mein jaati hain (messages list ke andar nahi), aur code ko hamesha response.stop_reason check karke decide karna chahiye ki aage kya karna hai.',
        },
        keyPoints: [
          {
            en: 'end_turn: Model finished naturally. max_tokens: Output was cut off—continue or raise max_tokens.',
            hinglish: 'end_turn: Model ne jawab poora kiya. max_tokens: Output beech mein kat gaya—ya toh continue karo ya max_tokens badhao.',
          },
          {
            en: 'tool_use: Model wants your app to execute a tool and return a tool_result message.',
            hinglish: 'tool_use: Model chahta hai ki aapka Python app tool run kare aur tool_result wapas bheje.',
          },
          {
            en: 'refusal: Claude declined the request for safety reasons—handle gracefully without retrying blindly.',
            hinglish: 'refusal: Safety policy ki wajah se request decline hui—blind retry mat karo, user ko graceful message dikhao.',
          },
        ],
        codeExample: {
          title: 'Python Messages API + stop_reason Switch',
          language: 'python',
          code: `import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from env

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    system="You are a concise Python code reviewer.",
    messages=[
        {"role": "user", "content": "Review: def add(a, b): return a + b"}
    ],
)

if response.stop_reason == "end_turn":
    print(response.content[0].text)
elif response.stop_reason == "max_tokens":
    # Truncated output: warn caller or send continuation turn
    print("Warning: Output truncated at max_tokens limit")
elif response.stop_reason == "tool_use":
    # Dispatch tool execution loop
    pass`,
          caption: {
            en: 'Always inspect stop_reason before trusting JSON or final text completeness.',
            hinglish: 'JSON parse karne ya final answer show karne se pehle hamesha stop_reason zaroor check karein.',
          },
        },
        examTrap: {
          en: 'Exam Trap: If JSON parsing fails intermittently on long outputs, check stop_reason == "max_tokens" FIRST before blaming the prompt—truncation is a top cause of broken JSON.',
          hinglish: 'Exam Trap: Agar bade outputs mein kabhi-kabhi JSON parse fail ho raha hai, toh prompt change karne se pehle check karein ki stop_reason == "max_tokens" toh nahi aa raha!',
        },
      },
      {
        id: 'apps-streaming-batches',
        title: {
          en: '2. Streaming vs. Message Batches API & Retry Resilience',
          hinglish: '2. Streaming vs. Message Batches API aur Retry Resilience',
        },
        explanation: {
          en: 'Use client.messages.stream() when Time-To-First-Token (TTFT) matters for interactive UX, or to avoid HTTP gateway timeouts on very long outputs. Use Message Batches (client.messages.batches.create) for offline, non-latency-sensitive workloads like bulk classification, nightly evals, or summarizing 50,000 support tickets—Batches cost 50% less and process asynchronously within 24 hours.',
          hinglish:
            'Jab interactive UI mein fast Time-To-First-Token (TTFT) chahiye ya long output par HTTP timeout avoid karna ho, tab client.messages.stream() use karein. Lekin jab kaam offline ho aur 24 hours tak wait chal sakta ho (jaise 50,000 tickets classify karna ya nightly evals), tab Message Batches API use karein—ispe 50% cost discount milta hai!',
        },
        keyPoints: [
          {
            en: 'The Python Anthropic SDK automatically retries transient 429 (rate limit), 408, 409, and >=500 errors (default max_retries=2).',
            hinglish: 'Python Anthropic SDK default roop se 429, 408, 409 aur >=500 transient errors par automatic retry karta hai (default max_retries=2).',
          },
          {
            en: 'For 429/529 under heavy load, respect Retry-After headers and use exponential backoff with jitter.',
            hinglish: 'Heavy load par 429/529 aane par Retry-After header aur exponential backoff with jitter follow karein.',
          },
          {
            en: 'Never expose ANTHROPIC_API_KEY in frontend/client JS—keep all SDK calls on a backend service.',
            hinglish: 'ANTHROPIC_API_KEY kabhi bhi frontend/browser code mein mat daalein—API calls hamesha backend se karein.',
          },
        ],
        comparisonTable: {
          headers: ['Workload Type', 'API Choice', 'Key Benefit', 'SLA / Latency'],
          rows: [
            ['Interactive chat / IDE copilot', 'Messages Streaming', 'Low TTFT, avoids gateway timeout', 'Real-time (ms to seconds)'],
            ['Nightly tagging / bulk evals', 'Message Batches API', '50% input/output cost discount', 'Async (up to 24 hours)'],
            ['Short synchronous backend step', 'Standard messages.create', 'Simple single request/response', 'Seconds'],
          ],
        },
        codeExample: {
          title: 'Streaming & Message Batches in Python',
          language: 'python',
          code: `import anthropic

client = anthropic.Anthropic(max_retries=4)

# 1) Interactive Streaming
with client.messages.stream(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Explain Python generators briefly."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)

# 2) Offline 50%-off Batch Processing
batch = client.messages.batches.create(
    requests=[
        {
            "custom_id": "ticket-101",
            "params": {
                "model": "claude-haiku-4-5-20251001",
                "max_tokens": 256,
                "messages": [{"role": "user", "content": "Classify: App crashes on login"}],
            },
        }
    ]
)`,
        },
      },
      {
        id: 'apps-multimodal',
        title: {
          en: '3. Multimodal Content Blocks (Images & PDFs)',
          hinglish: '3. Multimodal Content Blocks (Images aur PDFs)',
        },
        explanation: {
          en: 'Claude accepts structured content arrays inside a user message combining text, image, and document (PDF) blocks. Place large images or documents BEFORE your text question in the content list for best comprehension and prompt-caching alignment.',
          hinglish:
            'User message ke andar content ek list ban sakti hai jisme text, image aur document (PDF) blocks saath bhej sakte hain. Best accuracy aur caching alignment ke liye image ya PDF block ko apne text question se PEHLE rakhein.',
        },
        keyPoints: [
          {
            en: 'Supported image sources: base64 (media_type: image/jpeg, image/png, image/gif, image/webp) or URL.',
            hinglish: 'Images ko base64 (jpeg, png, gif, webp) ya direct URL source se bhej sakte hain.',
          },
          {
            en: 'Native PDF support via type: "document" lets Claude read both text and visual charts/tables inside PDFs.',
            hinglish: 'type: "document" ke through Claude PDF ke text ke saath charts, tables aur diagrams bhi visually padh sakta hai.',
          },
        ],
        codeExample: {
          title: 'Sending Base64 Image + Question',
          language: 'python',
          code: `import base64, anthropic

with open("architecture.png", "rb") as f:
    img_b64 = base64.standard_b64encode(f.read()).decode("utf-8")

client = anthropic.Anthropic()
msg = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=512,
    messages=[{
        "role": "user",
        "content": [
            {
                "type": "image",
                "source": {"type": "base64", "media_type": "image/png", "data": img_b64},
            },
            {"type": "text", "text": "List the bottlenecks shown in this diagram."},
        ],
    }],
)`,
        },
      },
      {
        id: 'apps-files-and-runtimes',
        title: {
          en: '4. Files API, Citations & Deployment Runtimes (1P vs. Bedrock / Vertex)',
          hinglish: '4. Files API, Citations aur Deployment Runtimes (1P vs. Bedrock / Vertex)',
        },
        explanation: {
          en: 'The Dec 7 Exam Guide covers multi-format ingestion via the Files API (upload a file once, get a file_id, and reference it repeatedly across turns or Code Execution without re-uploading base64 every turn), Citations (grounded span citations back to source documents), and choosing between Anthropic First-Party API, Amazon Bedrock, and Google Cloud Vertex AI based on enterprise compliance, IAM, regional residency, and feature availability.',
          hinglish:
            'Dec 7 Exam Guide mein Files API (ek baar file upload karke file_id ko baar-baar turns ya Code Execution mein reuse karna), Citations (source docs ke exact references), aur First-Party API vs. Amazon Bedrock vs. Google Vertex AI ke beech compliance/IAM/latency trade-offs cover hote hain.',
        },
        keyPoints: [
          {
            en: 'Files API avoids resending multi-megabyte PDFs or datasets on every turn and integrates with the code_execution tool.',
            hinglish: 'Files API se bade PDFs/CSVs har turn par base64 mein dobara nahi bhejne padte.',
          },
          {
            en: 'Choose Bedrock or Vertex AI when enterprise VPC/IAM, billing consolidation, or cloud-region compliance mandates it; use 1P API for fastest access to newest features.',
            hinglish: 'Enterprise IAM/VPC compliance ho toh Bedrock/Vertex AI, aur newest features sabse pehle chahiye toh First-Party Anthropic API best hai.',
          },
        ],
      },
    ],
  },
  {
    id: 'agents-workflows',
    order: 2,
    name: 'Agents and Workflows',
    shortName: 'Agents & Workflows',
    weightPercent: 17,
    summary: {
      en: 'Choosing workflows vs. autonomous agents, Claude Agent SDK, deterministic PreToolUse/PostToolUse hooks, subagent isolation, and diagnosing loop failures.',
      hinglish:
        'Fixed workflows vs. autonomous agents ka decision, Claude Agent SDK, deterministic PreToolUse/PostToolUse hooks, subagents ka isolated context, aur agent loops debug karna.',
    },
    academyCourses: [
      { label: 'Building with the Claude API', url: 'https://academy.claude.com/courses/building-with-the-claude-api' },
      { label: 'Introduction to Subagents', url: 'https://academy.claude.com/courses/introduction-to-subagents' },
      { label: 'Claude Managed Agents', url: 'https://academy.claude.com/tutorials/what-is-claude-managed-agents' },
    ],
    keySkills: [
      {
        en: 'Distinguish predictable workflows (chaining, routing, parallelization) from open-ended autonomous agents',
        hinglish: 'Predictable workflows (chaining, routing, parallelization) aur autonomous agents ke beech sahi architecture choose karna',
      },
      {
        en: 'Use the Claude Agent SDK with bounded loops (max_turns / budgets) and structured handoffs',
        hinglish: 'Claude Agent SDK mein max_turns / budget limits aur clean structured handoffs implement karna',
      },
      {
        en: 'Enforce hard security/business rules via deterministic PreToolUse & PostToolUse hooks rather than prompts',
        hinglish: 'Hard rules aur permissions ko prompt ke bharose chhodne ki jagah deterministic PreToolUse / PostToolUse hooks se enforce karna',
      },
      {
        en: 'Isolate noisy exploration inside subagents to keep the parent coordinator context clean',
        hinglish: 'Heavy search/exploration ko subagents mein isolate karna taaki main coordinator ka context clean aur focused rahe',
      },
    ],
    studySections: [
      {
        id: 'agents-vs-workflows',
        title: {
          en: '1. Workflows vs. Autonomous Agents',
          hinglish: '1. Workflows vs. Autonomous Agents Kab Use Karein',
        },
        explanation: {
          en: 'Anthropic strongly recommends starting with the simplest pattern that works. Workflows orchestrate LLMs and tools through predefined Python code paths (deterministic steps, predictable cost/latency). Autonomous Agents let Claude dynamically decide which tools to call and how many steps to take—best ONLY when the number of steps cannot be predicted in advance (e.g., open-ended codebase bug investigation).',
          hinglish:
            'Anthropic ka golden rule hai: sabse simple pattern se start karein. Workflows mein Python code predefined steps chalata hai (predictable cost, latency aur reliability). Autonomous Agents tab use karein jab path pehle se fix na ho aur Claude ko khud decide karna pade ki agla tool kaunsa chalana hai (jaise unknown repo bug dhundhna).',
        },
        keyPoints: [
          {
            en: 'Prompt Chaining: Step A -> validation gate -> Step B (great for fixed multi-stage pipelines).',
            hinglish: 'Prompt Chaining: Step A -> code check -> Step B (fixed pipelines ke liye best).',
          },
          {
            en: 'Routing: Fast classifier (Haiku) routes tickets to specialized prompts/tools.',
            hinglish: 'Routing: Fast classifier (Haiku) query ko sahi specialist prompt/tool par bhejta hai.',
          },
          {
            en: 'Parallelization (Sectioning / Voting): Run independent subtasks concurrently to cut latency or increase confidence.',
            hinglish: 'Parallelization: Independent tasks ek saath chalakar latency kam karna ya majority voting se accuracy badhana.',
          },
          {
            en: 'Evaluator-Optimizer: Generator drafts output; Evaluator critiques against criteria in a bounded loop.',
            hinglish: 'Evaluator-Optimizer: Ek Claude output banata hai aur doosra criteria check karke feedback deta hai.',
          },
        ],
        comparisonTable: {
          headers: ['Scenario', 'Best Pattern', 'Why'],
          rows: [
            ['Invoice OCR -> Validate fields -> Save to DB', 'Prompt Chaining Workflow', 'Fixed 3-step sequence; cheaper & deterministic'],
            ['Customer support triage (Billing / Tech / Refund)', 'Routing Workflow', 'Different domains need specialized prompts'],
            ['Fix failing test across unknown files in repo', 'Autonomous Agent Loop', 'Steps depend on what files/errors agent discovers'],
            ['Security + Style + Perf review of a PR', 'Parallelization (Sectioning)', 'Independent review lenses run simultaneously'],
          ],
        },
      },
      {
        id: 'agents-sdk-hooks',
        title: {
          en: '2. Claude Agent SDK, Subagents & Deterministic Hooks',
          hinglish: '2. Claude Agent SDK, Subagents aur Deterministic Hooks',
        },
        explanation: {
          en: 'Prompts are probabilistic—never rely solely on "Please do not delete production files" in a system prompt for hard safety or compliance rules. Instead, use deterministic code hooks like PreToolUse (runs BEFORE tool execution; can inspect arguments and block/deny dangerous calls) and PostToolUse (runs AFTER execution; can redact PII, log audits, or normalize outputs).',
          hinglish:
            'Prompts probabilistic hote hain—isliye "Please production files delete mat karna" sirf prompt mein likhna kaafi nahi hai. Hard rules ke liye deterministic Python hooks lagayein: PreToolUse (tool chalne se PEHLE args check karke block kare) aur PostToolUse (tool chalne ke BAAD audit log kare ya sensitive data redact kare).',
        },
        keyPoints: [
          {
            en: 'Always bound agent loops using max_turns (and cost/token budgets) so a stuck agent cannot spin forever.',
            hinglish: 'Agent loop mein hamesha max_turns aur token/cost budget set karein taaki stuck agent infinite loop mein na phase.',
          },
          {
            en: 'Subagents protect the orchestrator context window: each subagent gets a fresh context, executes noisy searches, and returns only a concise summary.',
            hinglish: 'Subagents main orchestrator ke context window ko bachate hain: subagent alag fresh context mein heavy logs padhta hai aur parent ko sirf crisp summary wapas deta hai.',
          },
        ],
        codeExample: {
          title: 'Deterministic PreToolUse Hook in Python (claude_agent_sdk)',
          language: 'python',
          code: `from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

BLOCKED_PREFIXES = ("rm -rf", "DROP TABLE", "git push --force")

async def guard_bash(input_data, tool_use_id, context):
    """Deterministic guardrail executed outside model probabilities."""
    cmd = input_data.get("tool_input", {}).get("command", "").strip()
    if any(bad in cmd for bad in BLOCKED_PREFIXES):
        return {
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": f"Blocked destructive command: {cmd}",
            }
        }
    return {}

options = ClaudeAgentOptions(
    allowed_tools=["Read", "Grep", "Bash"],
    max_turns=15,
    hooks={"PreToolUse": [HookMatcher(matcher="Bash", hooks=[guard_bash])]},
)`,
        },
        examTrap: {
          en: 'Exam Trap: If a question asks how to guarantee an agent NEVER calls delete_user or accesses /etc/passwd, the answer is a deterministic PreToolUse hook / code-level permission check—NOT stronger wording in the system prompt.',
          hinglish: 'Exam Trap: Agar question pooche ki "guarantee kaise karein ki agent kabhi delete_user na chalaye?", toh answer hamesha deterministic PreToolUse hook / code check hoga—system prompt mein "NEVER" likhna nahi!',
        },
      },
      {
        id: 'agents-managed-runtime',
        title: {
          en: '3. Self-Hosted Harness vs. Claude Managed Agents',
          hinglish: '3. Self-Hosted Harness vs. Claude Managed Agents',
        },
        explanation: {
          en: 'You can run agents either with a self-hosted harness (Claude Agent SDK or manual Messages API loop on your servers) or using Claude Managed Agents (Anthropic-hosted sandboxed runtime + event stream). Use Managed Agents when you want zero-ops sandboxed execution, built-in state/event streaming, and isolated environments; choose a self-hosted harness when you need custom in-process VPC database access or bespoke loop orchestration.',
          hinglish:
            'Agents ko ya toh aap apne server par self-hosted harness (Claude Agent SDK / manual loop) se chala sakte hain, ya Claude Managed Agents (Anthropic-hosted sandboxed runtime + event stream) se. Zero-ops sandboxed execution chahiye toh Managed Agents, aur agar custom VPC/in-process control chahiye toh self-hosted Agent SDK chunein.',
        },
        keyPoints: [
          {
            en: 'Persistent agent memory vs. session memory: keep durable facts in scoped memory stores, not bloated raw chat logs.',
            hinglish: 'Long-term memory ko structured/scoped store mein rakhein, poore raw chat logs mein nahi.',
          },
        ],
      },
    ],
  },
  {
    id: 'prompt-context',
    order: 3,
    name: 'Prompt and Context Engineering',
    shortName: 'Prompt & Context',
    weightPercent: 15,
    summary: {
      en: 'Structured prompt design with XML tags, few-shot examples, guaranteed structured JSON outputs, Prompt Caching mechanics, and long-context optimization.',
      hinglish:
        'XML tags aur few-shot examples ke saath structured prompts, guaranteed JSON structured outputs, Prompt Caching ke rules, aur long-context management.',
    },
    academyCourses: [
      { label: 'Building with the Claude API', url: 'https://academy.claude.com/courses/building-with-the-claude-api' },
    ],
    keySkills: [
      {
        en: 'Separate instructions, context, and examples clearly using XML tags (<document>, <rules>, <example>)',
        hinglish: 'XML tags (<document>, <rules>, <example>) se instructions, data aur examples ko cleanly separate karna',
      },
      {
        en: 'Enforce strict JSON schemas via structured outputs or tool-use schemas + Pydantic validation',
        hinglish: 'Structured outputs ya tool-use schema + Pydantic validation se guaranteed valid JSON lena',
      },
      {
        en: 'Implement Prompt Caching with static-first prefix ordering and cache_control breakpoints',
        hinglish: 'Prompt Caching ko static-first ordering (tools -> system -> messages) aur cache_control breakpoints ke saath sahi use karna',
      },
      {
        en: 'Place long documents at the top of the prompt and apply compaction in multi-turn sessions',
        hinglish: 'Lambe documents ko prompt ke upar rakhna aur long sessions mein context compaction use karna',
      },
    ],
    studySections: [
      {
        id: 'prompt-structure-json',
        title: {
          en: '1. Prompt Structure, XML Tags & Structured Outputs',
          hinglish: '1. Prompt Structure, XML Tags aur Structured Outputs',
        },
        explanation: {
          en: 'Claude was specifically trained to pay strong attention to XML tags as structural boundaries. Wrapping retrieved RAG documents in <documents> and instructions in <instructions> prevents data from bleeding into rules. For guaranteed schema-compliant JSON, use Structured Outputs (output_config / JSON schema) or a single forced tool call rather than hoping plain text stays valid JSON.',
          hinglish:
            'Claude XML tags ko boundaries ki tarah samajhne ke liye specially trained hai. RAG docs ko <documents> aur rules ko <instructions> mein rakhne se confusion nahi hota. Aur agar aapko 100% schema-valid JSON chahiye, toh sirf "Return JSON only" likhne ke bajaye Structured Outputs (JSON schema) ya forced tool schema use karein.',
        },
        keyPoints: [
          {
            en: 'Long-document placement: Put 20K-token docs FIRST, and your specific query/instructions at the BOTTOM (improves recall significantly).',
            hinglish: 'Long docs ko TOP par aur apna main question BOTTOM par rakhein—is se recall aur accuracy kaafi badhti hai.',
          },
          {
            en: 'Few-shot examples (<examples>): 2–4 diverse examples beat a paragraph of abstract formatting rules.',
            hinglish: 'Lambe rules likhne se behtar hai 2–4 clear <examples> dena—format consistency turant improve hoti hai.',
          },
        ],
        codeExample: {
          title: 'Structured Outputs with Pydantic (messages.parse & output_config)',
          language: 'python',
          code: `from pydantic import BaseModel
import anthropic

class TicketExtraction(BaseModel):
    category: str
    priority: str
    requires_refund: bool

client = anthropic.Anthropic()

# Option 1: High-level SDK helper (constrained decoding via Pydantic)
parsed_msg = client.messages.parse(
    model="claude-sonnet-4-5-20250929",
    max_tokens=512,
    messages=[{"role": "user", "content": "Order #99 arrived damaged, want refund."}],
    output_format=TicketExtraction,
)
ticket = parsed_msg.parsed_output

# Option 2: Low-level API payload with raw JSON schema
raw_resp = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=512,
    messages=[{"role": "user", "content": "Order #99 arrived damaged, want refund."}],
    output_config={
        "format": {"type": "json_schema", "schema": TicketExtraction.model_json_schema()}
    },
)`,
        },
      },
      {
        id: 'prompt-caching',
        title: {
          en: '2. Prompt Caching Mechanics & Prefix Ordering',
          hinglish: '2. Prompt Caching Mechanics aur Prefix Ordering',
        },
        explanation: {
          en: 'Prompt Caching saves up to 90% cost and dramatically lowers Time-To-First-Token on repeated prefixes (large system prompts, tool definitions, codebases, or reference docs). Caching is strictly prefix-based in the order: tools -> system -> messages. Any single character change earlier in the prefix invalidates the cache from that point onward!',
          hinglish:
            'Prompt Caching repeated prefixes par 90% tak input cost bacha sakta hai aur latency kam karta hai. Cache strictly prefix order mein kaam karta hai: tools -> system -> messages. Agar aapne static text se pehle koi dynamic timestamp ya user_id daal diya, toh har call par cache miss hoga!',
        },
        keyPoints: [
          {
            en: 'Always place volatile data (current timestamp, user ID, query) AFTER the cache_control breakpoint.',
            hinglish: 'Dynamic cheezein (timestamp, user query) hamesha cache_control breakpoint ke BAAD rakhein.',
          },
          {
            en: 'Default ephemeral TTL is 5 minutes (refreshed on each cache hit); optional 1-hour TTL is available for slower cadences.',
            hinglish: 'Default ephemeral cache TTL 5 minute hota hai (har cache hit par refresh hota hai); 1-hour extended TTL option bhi available hai.',
          },
          {
            en: 'Minimum cacheable prefix length applies (e.g., 1024–4096 tokens depending on model family); tiny prompts will not cache.',
            hinglish: 'Cache activate hone ke liye minimum token threshold (1024–4096 tokens, model ke hisaab se) poora hona zaroori hai.',
          },
        ],
        codeExample: {
          title: 'Correct Prompt Caching Breakpoint in Python',
          language: 'python',
          code: `response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=512,
    system=[
        {
            "type": "text",
            "text": LARGE_COMPANY_HANDBOOK_TEXT,  # >= 1024+ tokens, static
            "cache_control": {"type": "ephemeral"},
        }
    ],
    messages=[
        # Dynamic user query stays AFTER the cached system block
        {"role": "user", "content": f"Timestamp: {now}\nQuestion: {user_query}"}
    ],
)
print("Cache read tokens:", response.usage.cache_read_input_tokens)`,
        },
        examTrap: {
          en: 'Exam Trap: Putting "Current time: 2026-12-08 16:45:02" inside the cached system prompt causes 0 cache_read_input_tokens on every request because the prefix hash changes every second.',
          hinglish: 'Exam Trap: Agar system prompt ke start mein current timestamp daal diya, toh har request par prefix badal jayega aur cache_read_input_tokens hamesha 0 rahega!',
        },
      },
      {
        id: 'prompt-rag-grounding',
        title: {
          en: '3. Full-Context vs. RAG Trade-Offs, Hybrid Search & Defensive Parsing',
          hinglish: '3. Full-Context vs. RAG Trade-Offs, Hybrid Search aur Defensive Parsing',
        },
        explanation: {
          en: 'When corpus size fits comfortably in the context window and changes rarely (e.g., one 40-page handbook), full-context + Prompt Caching beats complex RAG. When corpora span thousands of live documents, use Hybrid RAG (BM25 lexical search + vector embeddings) for exact keyword + semantic recall. Always ground answers with citations ("say Not found when absent") and pair strict schemas with defensive fallback parsing if legacy callers ever return free text.',
          hinglish:
            'Jab documents chhote hon (jaise ek 40-page handbook), tab complex RAG ke bajaye Full-Context + Prompt Caching simpler aur zyada accurate hota hai. Jab corpus thousands of live docs ka ho, tab Hybrid RAG (BM25 keyword + semantic embeddings) use karein, exact citations maangein, aur defensive parsing fallback zaroor rakhein.',
        },
      },
    ],
  },
  {
    id: 'model-selection',
    order: 4,
    name: 'Model Selection and Optimization',
    shortName: 'Model Selection',
    weightPercent: 12,
    summary: {
      en: 'Choosing between Opus, Sonnet, and Haiku; model version pinning; Extended Thinking trade-offs; and cost/latency optimization.',
      hinglish:
        'Opus, Sonnet aur Haiku mein sahi selection, production mein model version pinning, Extended Thinking ke trade-offs, aur cost/latency optimization.',
    },
    academyCourses: [
      { label: 'Claude Platform 101', url: 'https://academy.claude.com/courses/claude-platform-101' },
      { label: 'Choosing the Right Model', url: 'https://academy.claude.com/tutorials/choosing-the-right-claude-model' },
    ],
    keySkills: [
      {
        en: 'Match model tier (Opus vs. Sonnet vs. Haiku) to latency, accuracy, and unit-economics constraints',
        hinglish: 'Task complexity, latency aur cost ke hisaab se Opus, Sonnet ya Haiku select karna',
      },
      {
        en: 'Pin exact dated model snapshots in production rather than floating aliases',
        hinglish: 'Production apps mein floating alias ki jagah exact dated model snapshot pin karna',
      },
      {
        en: 'Configure Extended Thinking (budget_tokens < max_tokens) only where deep reasoning justifies added latency',
        hinglish: 'Extended Thinking sirf complex reasoning tasks mein use karna aur budget_tokens < max_tokens rule follow karna',
      },
    ],
    studySections: [
      {
        id: 'model-tiers-pinning',
        title: {
          en: '1. Opus vs. Sonnet vs. Haiku & Version Pinning',
          hinglish: '1. Opus vs. Sonnet vs. Haiku aur Model Pinning',
        },
        explanation: {
          en: 'Selecting the biggest model for everything wastes money and hurts latency. Use Haiku for high-volume routing, classification, and simple extraction; Sonnet as the default workhorse for coding, RAG synthesis, and multi-step agents; and Opus for frontier reasoning, complex architecture design, or subtle multi-file debugging. In production, always pin an explicit model version ID after running your eval suite.',
          hinglish:
            'Har kaam ke liye sabse bada model use karne se cost aur latency dono badhte hain. High-volume classification/routing ke liye Haiku, coding aur production agents ke liye Sonnet, aur deep architecture/hard debugging ke liye Opus best hai. Production mein hamesha evals pass hone ke baad exact dated model ID pin karein.',
        },
        comparisonTable: {
          headers: ['Model Tier', 'Best Fit Workloads', 'Cost / Speed Profile'],
          rows: [
            ['Claude Haiku', 'Intent routing, spam filtering, fast JSON extraction, autocomplete', 'Lowest cost, ultra-low latency'],
            ['Claude Sonnet', 'Production agents, code generation, RAG QA, tool orchestration', 'Balanced intelligence & speed (default)'],
            ['Claude Opus', 'Complex system architecture, hard math/research, subtle root-cause debugging', 'Highest capability, higher cost/latency'],
          ],
        },
        keyPoints: [
          {
            en: 'Tiered routing (Haiku triages -> escalates only hard 15% to Sonnet/Opus) often slashes cost by >60% with zero quality loss.',
            hinglish: 'Tiered routing (Haiku pehle filter kare -> sirf mushkil 15% cases Sonnet/Opus ko bheje) se 60%+ cost bachti hai.',
          },
          {
            en: 'Model pinning prevents silent behavior shifts when Anthropic releases newer snapshots.',
            hinglish: 'Exact version pin karne se naya model release hone par aapke production prompts achanak break nahi hote.',
          },
        ],
      },
      {
        id: 'extended-thinking',
        title: {
          en: '2. Extended Thinking & Cost Optimization Levers',
          hinglish: '2. Extended Thinking aur Cost Optimization Levers',
        },
        explanation: {
          en: 'Extended Thinking gives Claude dedicated internal scratchpad tokens (thinking.budget_tokens) before writing the visible answer. Remember: thinking tokens count toward max_tokens (so max_tokens must exceed budget_tokens), and temperature adjustments are restricted when thinking is enabled. Use it for complex math, multi-constraint planning, or tricky code debugging—turn it OFF for simple extraction or latency-critical chat.',
          hinglish:
            'Extended Thinking mein Claude final answer dene se pehle internal reasoning tokens (thinking.budget_tokens) use karta hai. Important rule: thinking tokens bhi max_tokens mein ginte hain, isliye max_tokens hamesha budget_tokens se bada hona chahiye, aur thinking on hone par custom temperature set nahi kar sakte.',
        },
        codeExample: {
          title: 'Extended Thinking Configuration in Python',
          language: 'python',
          code: `response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=8000,  # MUST be > budget_tokens
    thinking={
        "type": "enabled",
        "budget_tokens": 4000,
    },
    messages=[
        {"role": "user", "content": "Find the race condition in this async lock design..."}
    ],
)

for block in response.content:
    if block.type == "thinking":
        print("[Reasoning summary]", len(block.thinking), "chars")
    elif block.type == "text":
        print(block.text)`,
        },
        examTrap: {
          en: 'Exam Trap: Combining Extended Thinking + custom temperature (e.g., temperature=0.2) or setting budget_tokens >= max_tokens raises an API 400 InvalidRequestError.',
          hinglish: 'Exam Trap: Extended Thinking ke saath custom temperature (jaise temperature=0.2) ya budget_tokens >= max_tokens bhejne par API 400 error deta hai!',
        },
      },
      {
        id: 'model-effort-rolling-cache',
        title: {
          en: '3. Effort Levels, Adaptive Thinking & Rolling Cache Checkpoints',
          hinglish: '3. Effort Levels, Adaptive Thinking aur Rolling Cache Checkpoints',
        },
        explanation: {
          en: 'Modern Claude models support configurable Effort levels (low, medium, high, max) and Adaptive Thinking—letting you dial reasoning compute up for hard planning or down for fast, cheap turns without swapping models. In multi-turn agent sessions, use layered/rolling cache breakpoints (e.g., one on static tools/system, and a moving breakpoint on the latest stable conversation turn) so long agent loops stay fast and affordable.',
          hinglish:
            'Latest Claude models mein Effort levels (low, medium, high, max) aur Adaptive Thinking se aap bina model change kiye reasoning depth aur cost control kar sakte hain. Lambe agent loops mein layered aur rolling cache breakpoints (ek static tools/system par, aur ek latest conversation turn par) lagane se har agle turn par heavy cache reuse milta hai.',
        },
      },
    ],
  },
]

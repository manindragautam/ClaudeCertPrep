import type { Question } from '../../core/types'

export const questionsPart1: Question[] = [
  // =========================================================================
  // DOMAIN 1: Applications and Integration (20% -> 14 questions)
  // =========================================================================
  {
    id: 'ccdvf-q01',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'Your Python service calls client.messages.create() to generate large JSON reports. About 10% of the time, json.loads(response.content[0].text) raises JSONDecodeError because the closing braces are missing. What should your code inspect first to diagnose the root cause?',
    options: [
      { id: 'a', text: 'Check whether response.stop_reason == "max_tokens"' },
      { id: 'b', text: 'Increase temperature from 0.0 to 0.7 for richer completions' },
      { id: 'c', text: 'Move the system prompt inside the first user message' },
      { id: 'd', text: 'Switch from client.messages.create() to client.messages.batches.create()' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Missing closing braces at the end of a long response usually points to output truncation.',
      hinglish: 'Response ke end mein closing braces missing hain—iska matlab output beech mein cut ho raha hoga.',
    },
    explanation: {
      en: 'When output exceeds max_tokens, Claude stops mid-generation and returns stop_reason == "max_tokens", leaving JSON incomplete. Checking stop_reason immediately confirms truncation so you can raise max_tokens or continue generation.',
      hinglish:
        'Jab output max_tokens limit cross karta hai, Claude beech mein ruk jaata hai aur stop_reason == "max_tokens" deta hai, jisse JSON adhoora reh jaata hai. Pehle stop_reason check karne se turant pata chal jaata hai ki truncation ki wajah se JSON toota hai.',
    },
    whyWrongSummary: {
      en: 'Higher temperature increases randomness rather than fixing truncation; moving system prompt or using Batches does not change max_tokens limits.',
      hinglish: 'Temperature badhane se randomness badhti hai, truncation fix nahi hota; system prompt move karne ya Batches use karne se max_tokens limit nahi badhti.',
    },
    tags: ['messages-api', 'stop_reason', 'truncation'],
  },
  {
    id: 'ccdvf-q02',
    domainId: 'apps-integration',
    difficulty: 'foundational',
    questionText:
      'Which parameter is mandatory on every client.messages.create() call in the Anthropic Python SDK?',
    options: [
      { id: 'a', text: 'system' },
      { id: 'b', text: 'temperature' },
      { id: 'c', text: 'max_tokens' },
      { id: 'd', text: 'stop_sequences' },
    ],
    correctOptionId: 'c',
    hint: {
      en: 'The API requires an explicit upper bound on generated output length.',
      hinglish: 'API har call mein output length ki ek explicit upper limit maangta hai.',
    },
    explanation: {
      en: 'In the Messages API, model, max_tokens, and messages are required parameters. system, temperature, and stop_sequences are optional.',
      hinglish:
        'Messages API mein model, max_tokens aur messages mandatory hote hain. system, temperature aur stop_sequences optional parameters hain.',
    },
    whyWrongSummary: {
      en: 'system, temperature, and stop_sequences all have defaults or are optional.',
      hinglish: 'system, temperature aur stop_sequences optional hain.',
    },
    tags: ['messages-api', 'parameters'],
  },
  {
    id: 'ccdvf-q03',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'A company needs to classify and tag 80,000 archived customer support emails overnight. Results are needed by 8:00 AM the next day, and minimizing API cost is the top priority. Which Anthropic API approach fits best?',
    options: [
      { id: 'a', text: 'Call client.messages.stream() sequentially in a Python for-loop' },
      { id: 'b', text: 'Submit requests via the Message Batches API (client.messages.batches.create)' },
      { id: 'c', text: 'Use Extended Thinking with a high budget_tokens on Claude Opus' },
      { id: 'd', text: 'Send all 80,000 emails inside a single Messages API request' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Look for an asynchronous Anthropic API designed for non-urgent bulk workloads with a 50% discount.',
      hinglish: 'Aisi async API chuno jo overnight bulk jobs ke liye bani hai aur 50% cost discount deti hai.',
    },
    explanation: {
      en: 'The Message Batches API processes large asynchronous workloads within 24 hours at a 50% discount compared to standard synchronous calls, making it ideal for overnight bulk classification.',
      hinglish:
        'Message Batches API asynchronous bulk jobs ko 24 hours ke andar process karta hai aur standard API ke comparison mein 50% sasta padta hai—overnight 80,000 emails ke liye yeh best hai.',
    },
    whyWrongSummary: {
      en: 'Sequential streaming takes too long and pays full price; Opus Extended Thinking over-spends; 80,000 emails exceed context window limits.',
      hinglish: 'Sequential streaming slow aur expensive hai; Opus Extended Thinking overkill hai; aur 80,000 emails ek single context window mein fit nahi honge.',
    },
    tags: ['batches-api', 'cost-optimization'],
  },
  {
    id: 'ccdvf-q04',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'Your Python web backend builds a multi-turn chat endpoint using the Messages API. A user sends two consecutive turns without an assistant reply in between because of a client retry bug, causing a 400 error. Why did the API reject the request?',
    options: [
      { id: 'a', text: 'Messages API calls cannot exceed 2 turns total' },
      { id: 'b', text: 'The messages list must alternate between user and assistant roles (or merge consecutive turns)' },
      { id: 'c', text: 'Assistant messages must be stored server-side by Anthropic using session_id' },
      { id: 'd', text: 'Streaming must be enabled whenever messages has more than 1 item' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Messages API conversations are stateless and expect a specific role sequence.',
      hinglish: 'Messages API stateless hai aur roles ka strict order expect karta hai.',
    },
    explanation: {
      en: 'The Messages API is stateless and requires strict role alternation (starting with user, alternating user/assistant) or merging consecutive same-role messages on your backend.',
      hinglish:
        'Messages API stateless hota hai aur user/assistant roles ka strict alternation expect karta hai. Agar retry bug se do user messages lagatar aa gaye, toh backend par unhe merge ya deduplicate karna chahiye.',
    },
    whyWrongSummary: {
      en: 'Anthropic does not maintain server-side chat sessions for raw Messages API; streaming is optional.',
      hinglish: 'Raw Messages API mein server-side session storage nahi hota; streaming bhi optional hai.',
    },
    tags: ['messages-api', 'stateless', 'roles'],
  },
  {
    id: 'ccdvf-q05',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'During peak traffic, your Python worker occasionally receives HTTP 429 (RateLimitError) and HTTP 529 (Overloaded) responses. What is the recommended production handling strategy?',
    options: [
      { id: 'a', text: 'Retry immediately in a tight while True loop without sleeping' },
      { id: 'b', text: 'Use exponential backoff with jitter and honor any Retry-After header' },
      { id: 'c', text: 'Catch the exception and permanently disable the user account' },
      { id: 'd', text: 'Expose the API key to the browser so each user calls Anthropic directly' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Avoid thundering-herd retries while respecting server rate-limit signals.',
      hinglish: 'Thundering-herd avoid karne ke liye wait time exponentially badhana aur jitter add karna best practice hai.',
    },
    explanation: {
      en: 'The Anthropic Python SDK already performs bounded retries on transient 429/5xx errors, and custom wrappers should use exponential backoff with jitter while respecting Retry-After headers so concurrent workers do not amplify traffic spikes.',
      hinglish:
        '429 aur 529 transient errors par exponential backoff with jitter aur Retry-After header follow karna production standard hai taaki saare workers ek saath retry karke load aur na badha dein.',
    },
    whyWrongSummary: {
      en: 'Tight loops worsen rate limits; exposing API keys in browser code is a severe security breach.',
      hinglish: 'Tight loop se rate-limit aur badhega; browser mein API key rakhna security vulnerability hai.',
    },
    tags: ['error-handling', 'rate-limits', 'resilience'],
  },
  {
    id: 'ccdvf-q06',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'You are building an interactive coding assistant where responses can take 20 seconds to complete, and your reverse proxy drops idle HTTP connections after 15 seconds. How should you integrate the Anthropic Python SDK?',
    options: [
      { id: 'a', text: 'Use client.messages.stream() so tokens flow immediately and keep the connection active' },
      { id: 'b', text: 'Set max_tokens=50 so every response completes in under 1 second' },
      { id: 'c', text: 'Set temperature=0 so the model generates faster' },
      { id: 'd', text: 'Use Message Batches API for real-time interactive chat' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Which mode sends Server-Sent Events incrementally instead of waiting for full generation?',
      hinglish: 'Kaunsa mode poora answer banne ka wait kiye bina tokens turant bhejna shuru kar deta hai?',
    },
    explanation: {
      en: 'Streaming via client.messages.stream() delivers incremental text deltas immediately, improving Time-To-First-Token (TTFT) and keeping HTTP connections alive past proxy idle timeouts.',
      hinglish:
        'client.messages.stream() se tokens turant stream hote rehte hain, jisse TTFT fast hota hai aur proxy connection idle timeout par drop nahi hota.',
    },
    whyWrongSummary: {
      en: 'max_tokens=50 cuts off useful answers; temperature=0 does not fix proxy timeouts; Batches is async (up to 24h).',
      hinglish: 'max_tokens=50 se answer adhoora rahega; temperature se timeout fix nahi hota; Batches real-time chat ke liye nahi hai.',
    },
    tags: ['streaming', 'ttft', 'timeouts'],
  },
  {
    id: 'ccdvf-q07',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'Review the Python snippet below. Which line contains a bug when sending a local PNG diagram to Claude?',
    codeSnippet: {
      language: 'python',
      code: `with open("diagram.png", "rb") as f:
    raw_bytes = f.read()

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=512,
    messages=[{
        "role": "user",
        "content": [
            {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": raw_bytes}},
            {"type": "text", "text": "Explain this diagram."}
        ]
    }]
)`,
    },
    options: [
      { id: 'a', text: 'media_type must be "png" instead of "image/png"' },
      { id: 'b', text: 'data must be a UTF-8 base64-encoded string, not raw binary bytes' },
      { id: 'c', text: 'The text block must always come before the image block' },
      { id: 'd', text: 'Images can only be passed inside the system parameter' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'JSON payloads cannot serialize raw Python bytes directly.',
      hinglish: 'JSON payload mein raw Python bytes direct nahi ja sakte—base64 string chahiye.',
    },
    explanation: {
      en: 'When source.type is "base64", the data field must be a base64-encoded ASCII/UTF-8 string: base64.standard_b64encode(raw_bytes).decode("utf-8"). Passing raw bytes fails JSON serialization.',
      hinglish:
        'Jab source.type "base64" ho, toh data field mein base64.standard_b64encode(raw_bytes).decode("utf-8") string deni zaroori hai; raw bytes JSON serialize nahi ho sakte.',
    },
    whyWrongSummary: {
      en: '"image/png" is the valid MIME type; placing the image before the text question is actually recommended.',
      hinglish: '"image/png" sahi MIME type hai, aur image ko text se pehle rakhna recommended practice hai.',
    },
    tags: ['multimodal', 'vision', 'python-sdk'],
  },
  {
    id: 'ccdvf-q08',
    domainId: 'apps-integration',
    difficulty: 'foundational',
    questionText:
      'Your application inspects response.stop_reason after calling Claude and receives "refusal". What should your integration do next?',
    options: [
      { id: 'a', text: 'Retry the identical request 10 times with temperature=1.0' },
      { id: 'b', text: 'Display a clear, user-friendly notice and do not blindly retry the refused request' },
      { id: 'c', text: 'Parse response.content[0].text as JSON anyway' },
      { id: 'd', text: 'Append the user prompt into system and resubmit' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'A refusal means safety policies blocked the request.',
      hinglish: 'Refusal ka matlab safety policy ne request block ki hai.',
    },
    explanation: {
      en: 'stop_reason == "refusal" indicates Claude declined to fulfill the request on safety grounds. Production apps should catch this branch, log metadata responsibly, and surface a polite fallback message instead of retrying or crashing a JSON parser.',
      hinglish:
        'stop_reason == "refusal" aane par app ko gracefully user-friendly message dikhana chahiye aur blind retry ya JSON parsing crash se bachna chahiye.',
    },
    whyWrongSummary: {
      en: 'Retrying identical unsafe requests wastes quota; parsing refusal text as JSON throws exceptions.',
      hinglish: 'Same request retry karne se quota waste hoga aur JSON parser crash karega.',
    },
    tags: ['stop_reason', 'refusal', 'error-handling'],
  },
  {
    id: 'ccdvf-q09',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'A developer needs Claude to analyze a 25-page financial report PDF that includes both dense text tables and bar charts. What is the cleanest way to send this in Python using the Messages API?',
    options: [
      { id: 'a', text: 'Pass the base64-encoded PDF inside a content block with type: "document"' },
      { id: 'b', text: 'Strip all charts and send only ASCII table text' },
      { id: 'c', text: 'Pass the PDF file path string directly inside system' },
      { id: 'd', text: 'Rename the file to .txt and read it as UTF-8' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Claude supports native PDF document blocks that read both text and visual charts.',
      hinglish: 'Claude native PDF document block support karta hai jisse text aur charts dono read ho jaate hain.',
    },
    explanation: {
      en: 'Using a type: "document" content block (with media_type: "application/pdf") lets Claude inspect both the text and visual elements such as bar charts and layouts directly.',
      hinglish:
        'type: "document" content block (media_type: "application/pdf") use karne se Claude PDF ke text ke saath charts aur visual layouts bhi read kar paata hai.',
    },
    whyWrongSummary: {
      en: 'Stripping charts loses visual data; local file paths in system cannot be read by the API server.',
      hinglish: 'Charts hatane se visual info gayab ho jayegi aur API server aapke local file path ko read nahi kar sakta.',
    },
    tags: ['multimodal', 'pdf', 'document-block'],
  },
  {
    id: 'ccdvf-q10',
    domainId: 'apps-integration',
    difficulty: 'foundational',
    questionText:
      'Where should your Python backend store and load the Anthropic API key in production?',
    options: [
      { id: 'a', text: 'Hardcoded inside client = anthropic.Anthropic(api_key="sk-ant-...") in Git' },
      { id: 'b', text: 'In a secret manager / environment variable ANTHROPIC_API_KEY read server-side' },
      { id: 'c', text: 'Inside a public React environment variable bundled into browser JS' },
      { id: 'd', text: 'Inside CLAUDE.md so Claude Code knows it' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'The Anthropic() constructor automatically reads a specific environment variable.',
      hinglish: 'anthropic.Anthropic() bina args ke ek standard environment variable read karta hai.',
    },
    explanation: {
      en: 'Storing ANTHROPIC_API_KEY in a secret manager or server-side environment variable keeps credentials out of Git history and client bundles. anthropic.Anthropic() automatically picks up os.environ["ANTHROPIC_API_KEY"].',
      hinglish:
        'ANTHROPIC_API_KEY ko server-side environment variable ya secret manager mein rakhna chahiye; anthropic.Anthropic() ise automatically read kar leta hai aur key Git ya browser mein leak nahi hoti.',
    },
    whyWrongSummary: {
      en: 'Hardcoding in Git, browser bundles, or CLAUDE.md exposes your key to unauthorized usage.',
      hinglish: 'Git, browser JS ya CLAUDE.md mein key rakhne se credential leak ho jaata hai.',
    },
    tags: ['api-keys', 'security', 'python-sdk'],
  },
  {
    id: 'ccdvf-q11',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'Your Python script runs a fixed 10-second timeout on HTTP requests, and some complex Sonnet calls take 18 seconds before returning the full response. Switching to streaming is not possible in this legacy webhook worker. What SDK configuration should you adjust?',
    options: [
      { id: 'a', text: 'Pass an appropriate timeout (e.g., timeout=60.0) to anthropic.Anthropic(...) or per-request' },
      { id: 'b', text: 'Set stop_sequences=["TIMEOUT"]' },
      { id: 'c', text: 'Reduce max_retries to 0 and keep timeout=10.0' },
      { id: 'd', text: 'Change role from "user" to "system"' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'The Anthropic Python client accepts a configurable HTTP timeout.',
      hinglish: 'Anthropic Python client mein explicit timeout parameter pass kiya ja sakta hai.',
    },
    explanation: {
      en: 'Setting a realistic client or per-request timeout (e.g., anthropic.Anthropic(timeout=60.0)) prevents premature client-side ReadTimeout failures on longer synchronous generations.',
      hinglish:
        'Client ya request level par realistic timeout (jaise timeout=60.0) set karne se lambi synchronous calls par premature ReadTimeout errors nahi aate.',
    },
    whyWrongSummary: {
      en: 'stop_sequences matches output text, not elapsed time; keeping 10s timeout still fails.',
      hinglish: 'stop_sequences text match karta hai, time nahi; 10s timeout rakhne par error aata rahega.',
    },
    tags: ['timeouts', 'python-sdk', 'production'],
  },
  {
    id: 'ccdvf-q12',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'You want to support async concurrency in a FastAPI backend calling Claude for 25 independent user requests simultaneously without blocking the event loop. Which Anthropic Python client class should you use?',
    options: [
      { id: 'a', text: 'anthropic.Anthropic() inside async def handlers' },
      { id: 'b', text: 'anthropic.AsyncAnthropic() awaited with asyncio.gather()' },
      { id: 'c', text: 'anthropic.BatchAnthropic() with sleep(1)' },
      { id: 'd', text: 'anthropic.SyncPoolAnthropic()' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'FastAPI async endpoints require an asyncio-compatible client.',
      hinglish: 'FastAPI ke async def routes mein non-blocking asyncio client use karna hota hai.',
    },
    explanation: {
      en: 'anthropic.AsyncAnthropic() provides non-blocking async/await methods (await client.messages.create(...)) built on httpx.AsyncClient, allowing FastAPI and asyncio.gather() to run concurrent requests cleanly.',
      hinglish:
        'FastAPI mein event loop block na ho iske liye anthropic.AsyncAnthropic() use karte hain aur await client.messages.create(...) ko asyncio.gather() ke saath chalate hain.',
    },
    whyWrongSummary: {
      en: 'Synchronous Anthropic() blocks the asyncio event loop; the other class names do not exist.',
      hinglish: 'Sync Anthropic() event loop ko block kar dega; baaki dono class names exist hi nahi karte.',
    },
    tags: ['async', 'fastapi', 'python-sdk'],
  },
  {
    id: 'ccdvf-q13',
    domainId: 'apps-integration',
    difficulty: 'intermediate',
    questionText:
      'What is the purpose of setting stop_sequences=["</sql>"] in a client.messages.create() request?',
    options: [
      { id: 'a', text: 'Claude stops generating immediately as soon as it emits "</sql>", returning stop_reason == "stop_sequence"' },
      { id: 'b', text: 'Claude deletes all text before "</sql>" from the output' },
      { id: 'c', text: 'The API automatically executes the SQL query inside </sql>' },
      { id: 'd', text: 'It prevents prompt injection inside SQL databases' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Stop sequences act as custom early-termination strings.',
      hinglish: 'Stop sequences custom strings hoti hain jahan model turant generation rok deta hai.',
    },
    explanation: {
      en: 'When Claude generates any string in stop_sequences, generation halts immediately (the stop sequence itself is excluded from output) and response.stop_reason is set to "stop_sequence" with response.stop_sequence showing which sequence triggered.',
      hinglish:
        'Jaise hi model stop_sequences mein di gayi string generate karta hai, API turant ruk jaata hai aur stop_reason == "stop_sequence" milta hai—extra tokens aur latency dono bachte hain.',
    },
    whyWrongSummary: {
      en: 'Stop sequences do not execute SQL, filter prior text, or prevent SQL injection.',
      hinglish: 'Stop sequences SQL execute nahi karti aur na hi injection rokti hain.',
    },
    tags: ['stop_sequences', 'messages-api'],
  },
  {
    id: 'ccdvf-q14',
    domainId: 'apps-integration',
    difficulty: 'scenario',
    questionText:
      'After upgrading your integration, you observe response.usage.input_tokens and response.usage.output_tokens in logs, but your cost tracking script misses tokens consumed during prompt caching. Which usage fields must your Python telemetry also record?',
    options: [
      { id: 'a', text: 'cache_creation_input_tokens and cache_read_input_tokens' },
      { id: 'b', text: 'cached_output_tokens and saved_tokens' },
      { id: 'c', text: 'system_tokens and tool_tokens' },
      { id: 'd', text: 'billing_tokens_v2' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Anthropic splits cache writes and cache hits into two explicit usage counters.',
      hinglish: 'Anthropic usage object mein cache write aur cache hit ke liye do alag fields aati hain.',
    },
    explanation: {
      en: 'Total input token accounting with prompt caching requires tracking input_tokens (uncached tokens after the last breakpoint), cache_creation_input_tokens (cache writes), and cache_read_input_tokens (cache hits).',
      hinglish:
        'Prompt caching ke saath accurate billing track karne ke liye input_tokens ke saath cache_creation_input_tokens (write) aur cache_read_input_tokens (hit) bhi log karna zaroori hai.',
    },
    whyWrongSummary: {
      en: 'The other field names do not exist in Anthropic response.usage.',
      hinglish: 'Baaki field names Anthropic response.usage schema mein exist nahi karti.',
    },
    tags: ['usage', 'telemetry', 'prompt-caching'],
  },

  // =========================================================================
  // DOMAIN 2: Agents and Workflows (17% -> 12 questions)
  // =========================================================================
  {
    id: 'ccdvf-q15',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'Your team needs to process uploaded insurance claim PDFs through three fixed steps: (1) extract claim fields, (2) verify policy coverage via a Python DB lookup, and (3) generate a standardized claim summary. Which architecture should you implement?',
    options: [
      { id: 'a', text: 'An autonomous multi-agent swarm with unrestricted bash access' },
      { id: 'b', text: 'A deterministic prompt-chaining workflow orchestrated in Python code' },
      { id: 'c', text: 'A single giant prompt with 20 MCP servers attached' },
      { id: 'd', text: 'An unbounded recursive agent loop without max_turns' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'The sequence of steps is completely known and fixed upfront.',
      hinglish: 'Yahan saare 3 steps pehle se fixed aur predictable hain.',
    },
    explanation: {
      en: 'When steps are fixed and predictable, a deterministic workflow (prompt chaining + Python code gates) is cheaper, faster, easier to debug, and far more reliable than an open-ended autonomous agent.',
      hinglish:
        'Jab workflow ke steps pehle se fixed hon (Extract -> DB verify -> Summary), tab autonomous agent ki jagah deterministic Python prompt-chaining workflow best hota hai—sasta, fast aur reliable.',
    },
    whyWrongSummary: {
      en: 'Autonomous swarms and unbounded loops add unnecessary latency, cost, and failure modes to fixed pipelines.',
      hinglish: 'Fixed pipeline mein autonomous agent ya unbounded loop lagana unnecessary cost aur complexity badhata hai.',
    },
    tags: ['workflows', 'prompt-chaining', 'architecture'],
  },
  {
    id: 'ccdvf-q16',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'You are building an autonomous debugging agent using the Claude Agent SDK that has access to a bash tool. Compliance requires a 100% guarantee that the agent can NEVER execute "rm -rf" or "DROP TABLE", even if tricked by a weird file comment. How should you enforce this?',
    options: [
      { id: 'a', text: 'Write "CRITICAL: NEVER RUN rm -rf OR DROP TABLE" in uppercase in the system prompt' },
      { id: 'b', text: 'Implement a deterministic PreToolUse hook in Python that inspects tool inputs and denies blocked commands' },
      { id: 'c', text: 'Set temperature=0 so the model obeys system instructions deterministically' },
      { id: 'd', text: 'Ask a second Claude model afterward whether the command was safe' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Model prompts are probabilistic; hard guarantees must execute outside model outputs.',
      hinglish: 'System prompt probabilistic hota hai—100% guarantee code-level hook se hi milti hai.',
    },
    explanation: {
      en: 'A PreToolUse hook intercepts tool calls deterministically in code before execution, guaranteeing that prohibited commands are blocked regardless of prompt injection or model mistakes.',
      hinglish:
        'PreToolUse hook tool execute hone se pehle Python code mein arguments check karke dangerous commands ko deterministically block kar deta hai—model ke mood ya prompt injection par depend nahi karta.',
    },
    whyWrongSummary: {
      en: 'Uppercase prompts and temperature=0 are still probabilistic; checking after execution (PostToolUse) is too late to prevent deletion.',
      hinglish: 'Prompt mein uppercase likhna ya temperature=0 100% guarantee nahi dete; execution ke baad check karne se pehle hi damage ho chuka hoga.',
    },
    tags: ['agent-sdk', 'hooks', 'PreToolUse', 'guardrails'],
  },
  {
    id: 'ccdvf-q17',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'In a multi-agent research application, a coordinator agent must investigate 40 large log files to find why checkout failed. When the coordinator reads all 40 files directly in its main context, accuracy drops sharply and token costs explode. Which pattern fixes this?',
    options: [
      { id: 'a', text: 'Delegate file investigation to subagents with isolated context windows that return concise findings to the coordinator' },
      { id: 'b', text: 'Disable max_tokens so the coordinator can hold infinite tokens' },
      { id: 'c', text: 'Ask the user to manually summarize all 40 log files first' },
      { id: 'd', text: 'Repeat the system prompt after every single log file' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Keep noisy raw exploration out of the parent agent context.',
      hinglish: 'Heavy log files ki exploration ko alag isolated contexts mein offload karein.',
    },
    explanation: {
      en: 'Subagents run in isolated context windows, absorb the noisy intermediate file reads and tool outputs, and return only clean, structured summaries to the parent coordinator—preventing context bloat and context rot.',
      hinglish:
        'Subagents alag isolated context windows mein heavy logs scan karte hain aur parent coordinator ko sirf clean findings wapas dete hain—isse main agent ka context sharp aur sasta rehta hai.',
    },
    whyWrongSummary: {
      en: 'Context windows are finite; repeating system prompts adds even more bloat.',
      hinglish: 'Context window finite hoti hai aur system prompt repeat karne se token bloat aur badhega.',
    },
    tags: ['subagents', 'context-isolation', 'multi-agent'],
  },
  {
    id: 'ccdvf-q18',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'Every time your customer-support agent calls a CRM lookup tool, customer phone numbers and SSNs appear in the tool output. You need to ensure PII is automatically masked BEFORE the output is logged to telemetry or appended to the agent message history. Which hook fits best?',
    options: [
      { id: 'a', text: 'PostToolUse hook' },
      { id: 'b', text: 'PreToolUse hook' },
      { id: 'c', text: 'stop_sequence hook' },
      { id: 'd', text: 'Prompt caching breakpoint' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'This transformation needs to happen right after the tool returns its data.',
      hinglish: 'Tool run hone ke turant BAAD aur result model/logs tak jaane se pehle filter lagana hai.',
    },
    explanation: {
      en: 'A PostToolUse hook runs deterministically immediately after a tool executes, making it the ideal place to redact PII, enforce output normalization, or emit audit logs before the result enters conversation history.',
      hinglish:
        'PostToolUse hook tool execute hone ke turant baad chalta hai, isliye PII mask karne, output sanitize karne aur audit logging ke liye yeh exact sahi jagah hai.',
    },
    whyWrongSummary: {
      en: 'PreToolUse runs before the tool executes (when the CRM response does not exist yet).',
      hinglish: 'PreToolUse tool chalne se pehle chalta hai, tab CRM ka output aaya hi nahi hota.',
    },
    tags: ['PostToolUse', 'hooks', 'pii'],
  },
  {
    id: 'ccdvf-q19',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'An autonomous coding agent keeps calling `search_files` with slightly tweaked queries for 45 consecutive turns without editing any code, burning $4 per run. What two safeguards are missing?',
    options: [
      { id: 'a', text: 'Bounded max_turns / budget limit AND better loop termination / tool guidance' },
      { id: 'b', text: 'Higher temperature and removing all tool descriptions' },
      { id: 'c', text: 'Switching from JSON to YAML for API transport' },
      { id: 'd', text: 'Removing stop_reason checks in the loop' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Autonomous loops always need hard iteration/budget caps and clear stopping criteria.',
      hinglish: 'Agent loop par hard turn/cost cap aur clear stopping instructions zaroori hain.',
    },
    explanation: {
      en: 'Production agents must enforce explicit max_turns / token budget caps to stop runaway loops, paired with clear tool instructions on when to stop searching and escalate or proceed.',
      hinglish:
        'Production agents mein hamesha max_turns / budget cap lagana chahiye taaki infinite loop na chale, aur tools/prompt mein clear guidance honi chahiye ki kab search band karke next step lena hai.',
    },
    whyWrongSummary: {
      en: 'Removing tool descriptions worsens tool thrashing; removing stop_reason checks breaks the loop.',
      hinglish: 'Tool descriptions hatane se agent aur confuse hoga; stop_reason check hatane se loop hi toot jayega.',
    },
    tags: ['agent-loop', 'max_turns', 'debugging'],
  },
  {
    id: 'ccdvf-q20',
    domainId: 'agents-workflows',
    difficulty: 'foundational',
    questionText:
      'Which workflow pattern uses a fast model (like Claude Haiku) to inspect an incoming user request and direct it to one of several specialized downstream prompts (Billing, Bug Report, or Account Security)?',
    options: [
      { id: 'a', text: 'Routing' },
      { id: 'b', text: 'Evaluator-Optimizer' },
      { id: 'c', text: 'Autonomous Subagent Swarm' },
      { id: 'd', text: 'Batch Summarization' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Classify once, then dispatch to a specialized handler.',
      hinglish: 'Pehle request classify karo, phir specialized prompt/handler par bhejo.',
    },
    explanation: {
      en: 'The Routing workflow classifies an input first and routes it to a dedicated, specialized prompt/tool chain—avoiding one bloated jack-of-all-trades system prompt.',
      hinglish:
        'Routing pattern mein ek fast classifier request ko alag-alag specialized prompts/handlers par route karta hai, jisse har category par accuracy badhti hai aur cost kam rehti hai.',
    },
    whyWrongSummary: {
      en: 'Evaluator-Optimizer is an iterative critique loop; Swarm is open-ended multi-agent execution.',
      hinglish: 'Evaluator-Optimizer critique loop ke liye hota hai, classification dispatch ke liye nahi.',
    },
    tags: ['routing', 'workflows'],
  },
  {
    id: 'ccdvf-q21',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'A PR review pipeline needs to check every pull request simultaneously for (1) security vulnerabilities, (2) Python style compliance, and (3) missing unit tests, then merge the three reports. Which workflow pattern minimizes total wall-clock latency?',
    options: [
      { id: 'a', text: 'Parallelization (Sectioning) with asyncio.gather()' },
      { id: 'b', text: 'Sequential Prompt Chaining' },
      { id: 'c', text: 'Single-turn Message Batch (24h SLA)' },
      { id: 'd', text: 'Evaluator-Optimizer with 10 iterations' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'The three review subtasks do not depend on each other.',
      hinglish: 'Teeno review checks ek doosre par depend nahi karte—ek saath chal sakte hain.',
    },
    explanation: {
      en: 'Parallelization (Sectioning) splits independent subtasks so they execute concurrently (e.g., via asyncio.gather with AsyncAnthropic), cutting wall-clock latency to the slowest single branch while keeping each prompt focused.',
      hinglish:
        'Parallelization (Sectioning) mein independent checks ek saath concurrently chalte hain, jisse total time kam ho jaata hai aur har prompt apne specific task par focused rehta hai.',
    },
    whyWrongSummary: {
      en: 'Sequential chaining triples latency; Message Batches is for offline 24h jobs, not immediate PR feedback.',
      hinglish: 'Sequential chaining mein time 3x lagega; Batches real-time PR check ke liye slow hai.',
    },
    tags: ['parallelization', 'workflows', 'latency'],
  },
  {
    id: 'ccdvf-q22',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'You are building an automated Python code-refactorer where one Claude call writes refactored code and a second Claude call reviews it against strict security and readability criteria, feeding critique back up to 3 times until approved. What is this pattern called?',
    options: [
      { id: 'a', text: 'Evaluator-Optimizer workflow' },
      { id: 'b', text: 'Routing workflow' },
      { id: 'c', text: 'Static Prompt Caching' },
      { id: 'd', text: 'One-shot extraction' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'One LLM generates/refines while another evaluates against explicit criteria.',
      hinglish: 'Ek call generate/improve karta hai aur doosra evaluate karke feedback deta hai.',
    },
    explanation: {
      en: 'The Evaluator-Optimizer pattern pairs a generator call with an evaluator call in a bounded feedback loop—ideal when clear evaluation criteria exist and iterative refinement measurably improves quality.',
      hinglish:
        'Evaluator-Optimizer pattern mein generator aur evaluator bounded loop mein kaam karte hain jab tak quality criteria meet na ho jayein.',
    },
    whyWrongSummary: {
      en: 'Routing dispatches once without iterative critique; caching and extraction are not refinement loops.',
      hinglish: 'Routing sirf ek baar dispatch karta hai, iterative critique loop nahi chalata.',
    },
    tags: ['evaluator-optimizer', 'workflows'],
  },
  {
    id: 'ccdvf-q23',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'When building a custom agent loop in Python using the Messages API, when should your while-loop terminate and return a final answer to the user?',
    options: [
      { id: 'a', text: 'When response.stop_reason == "end_turn" (or max_turns is reached)' },
      { id: 'b', text: 'Immediately after the first tool_use response' },
      { id: 'c', text: 'Only when response.usage.output_tokens == 0' },
      { id: 'd', text: 'Whenever response.content contains more than 1 block' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'A tool_use stop_reason means the loop must continue, whereas end_turn means Claude is done.',
      hinglish: 'tool_use par loop aage chalta hai; end_turn aane par Claude ne final answer de diya hota hai.',
    },
    explanation: {
      en: 'An agent loop keeps executing tools and appending tool_result messages while stop_reason == "tool_use" (up to max_turns), and exits to return the final text when stop_reason == "end_turn" (or handles max_tokens/refusal).',
      hinglish:
        'Agent loop tab tak tools chalata hai jab tak stop_reason == "tool_use" milta rahe (within max_turns), aur stop_reason == "end_turn" milte hi final answer user ko return kar deta hai.',
    },
    whyWrongSummary: {
      en: 'Exiting on the first tool_use prevents the tool from ever being executed.',
      hinglish: 'Pehle tool_use par ruk jaane se tool kabhi execute hi nahi hoga.',
    },
    tags: ['agent-loop', 'stop_reason', 'python'],
  },
  {
    id: 'ccdvf-q24',
    domainId: 'agents-workflows',
    difficulty: 'scenario',
    questionText:
      'Which scenario is the BEST justification for choosing an autonomous Agent (using the Claude Agent SDK) over a fixed workflow?',
    options: [
      { id: 'a', text: 'Converting every incoming CSV row into a fixed 4-column JSON object' },
      { id: 'b', text: 'Investigating a production bug across an unfamiliar 500-file repository where each search result determines what files or tests to inspect next' },
      { id: 'c', text: 'Translating 10,000 product titles from English to Hindi' },
      { id: 'd', text: 'Validating whether a user-entered email string matches a regex' },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Agents shine when the path and number of steps are unpredictable.',
      hinglish: 'Autonomous agent tabhi chuno jab steps pehle se fix na hon aur har discovery agla step decide kare.',
    },
    explanation: {
      en: 'Autonomous agents are designed for open-ended tasks where the required sequence of tool calls cannot be hardcoded upfront—such as diagnosing bugs across unknown codebases.',
      hinglish:
        'Unfamiliar codebase mein bug debug karna open-ended task hai jahan pehle se steps fix nahi kar sakte—yahan Claude Agent SDK ka autonomous loop best fit hota hai.',
    },
    whyWrongSummary: {
      en: 'CSV conversion and bulk translation are predictable pipelines; email validation doesn’t even need an LLM.',
      hinglish: 'CSV conversion aur translation predictable pipelines hain; email regex ke liye toh LLM ki zaroorat hi nahi.',
    },
    tags: ['agent-sdk', 'architecture'],
  },
  {
    id: 'ccdvf-q25',
    domainId: 'agents-workflows',
    difficulty: 'intermediate',
    questionText:
      'When an orchestrator delegates a task to a subagent, what should the subagent return to the orchestrator to maximize overall system reliability?',
    options: [
      { id: 'a', text: 'A concise, structured handoff artifact (summary, verified findings, file paths/citations) rather than raw intermediate tool logs' },
      { id: 'b', text: 'The entire raw dump of every terminal command and 50KB file it read' },
      { id: 'c', text: 'Nothing—subagents should silently mutate global variables' },
      { id: 'd', text: 'A new copy of the orchestrator’s system prompt' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Protect the orchestrator’s attention and context budget.',
      hinglish: 'Orchestrator ke context window ko clean aur compact rakhna zaroori hai.',
    },
    explanation: {
      en: 'Clean structured handoffs preserve the benefit of subagent isolation: the orchestrator receives verified conclusions and exact references without drowning in raw search noise.',
      hinglish:
        'Subagent se concise structured summary (findings + exact file paths) lene se orchestrator ka context clean rehta hai aur decision-making sharp hoti hai.',
    },
    whyWrongSummary: {
      en: 'Dumping raw 50KB logs defeats context isolation and degrades orchestrator reasoning.',
      hinglish: 'Poora raw log dump karne se context isolation ka fayda hi khatam ho jaata hai.',
    },
    tags: ['subagents', 'handoff', 'context-management'],
  },
  {
    id: 'ccdvf-q26',
    domainId: 'agents-workflows',
    difficulty: 'foundational',
    questionText:
      'What does the Claude Agent SDK provide out of the box compared to writing raw HTTP calls to the Messages API?',
    options: [
      { id: 'a', text: 'A managed agent loop, tool execution harness, context/session handling, and lifecycle hooks (such as PreToolUse/PostToolUse)' },
      { id: 'b', text: 'Free unlimited API tokens with no Anthropic account' },
      { id: 'c', text: 'Automatic SQL database hosting for your company' },
      { id: 'd', text: 'Replacement of Python’s standard library' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think about the harness that turns a single-turn API into a reliable multi-turn agent.',
      hinglish: 'Agent SDK woh harness deta hai jo agent loop, tools, context aur hooks ko clean tareeke se manage karta hai.',
    },
    explanation: {
      en: 'The Claude Agent SDK packages the production agent harness—managing the multi-turn tool loop, built-in tools/MCP integration, context compaction, subagents, and deterministic hooks.',
      hinglish:
        'Claude Agent SDK aapko built-in agent loop, tool harness, context management, subagents aur deterministic hooks (PreToolUse/PostToolUse) ready-made deta hai.',
    },
    whyWrongSummary: {
      en: 'It still uses your Anthropic billing/credentials and does not host databases.',
      hinglish: 'Yeh billing bypass nahi karta aur na hi database host karta hai.',
    },
    tags: ['agent-sdk', 'foundations'],
  },
]

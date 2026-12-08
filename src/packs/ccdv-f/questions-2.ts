import type { Question } from '../../core/types'

export const questionsPart2: Question[] = [
  // =========================================================================
  // DOMAIN 3: Prompt and Context Engineering (15% -> 11 questions)
  // =========================================================================
  {
    id: 'ccdvf-q27',
    domainId: 'prompt-context',
    difficulty: 'scenario',
    questionText:
      'You added cache_control={"type": "ephemeral"} to your 4,000-token system prompt, yet response.usage.cache_read_input_tokens is ALWAYS 0 across consecutive requests. Look at the code below—what is breaking the prompt cache?',
    codeSnippet: {
      language: 'python',
      code: `system_block = [
    {
        "type": "text",
        "text": f"Request timestamp: {datetime.utcnow().isoformat()}\\n" + POLICY_MANUAL,
        "cache_control": {"type": "ephemeral"},
    }
]`,
    },
    options: [
      { id: 'a', text: 'The dynamic timestamp at the start changes the prefix on every request, invalidating the cache' },
      { id: 'b', text: 'POLICY_MANUAL is 4,000 tokens, which exceeds the maximum cache limit' },
      { id: 'c', text: 'Prompt caching only works when messages has at least 10 turns' },
      { id: 'd', text: 'cache_control type must be "permanent" instead of "ephemeral"' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Prompt caching hashes exact prefixes from the beginning of tools -> system -> messages.',
      hinglish: 'Prompt cache prefix ke exact byte/token match par kaam karta hai—start mein dynamic value daalne se prefix badal jaata hai.',
    },
    explanation: {
      en: 'Prompt caching is strictly prefix-based. Placing a changing timestamp before POLICY_MANUAL changes the prefix hash on every call, forcing a fresh cache write instead of a cache read. Move dynamic values into the user message AFTER the cache breakpoint.',
      hinglish:
        'Prompt caching strictly prefix-based hota hai. POLICY_MANUAL ke pehle dynamic timestamp daalne se har request mein prefix badal jaata hai aur cache miss hota hai. Dynamic timestamp ko user message mein cache breakpoint ke BAAD bhejein.',
    },
    whyWrongSummary: {
      en: '4,000 tokens is well above minimum cache thresholds; ephemeral is the valid type; single-turn requests cache fine.',
      hinglish: '4,000 tokens caching ke liye bilkul valid hai; "ephemeral" sahi type hai.',
    },
    tags: ['prompt-caching', 'prefix-ordering'],
  },
  {
    id: 'ccdvf-q28',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'In what exact order does Anthropic evaluate the prefix for Prompt Caching across request fields?',
    options: [
      { id: 'a', text: 'tools -> system -> messages' },
      { id: 'b', text: 'messages -> system -> tools' },
      { id: 'c', text: 'system -> messages -> tools' },
      { id: 'd', text: 'max_tokens -> temperature -> system' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Tool definitions sit at the very top of the cached hierarchy.',
      hinglish: 'Sabse pehle tools aate hain, phir system prompt, aur sabse end mein messages.',
    },
    explanation: {
      en: 'Prompt caching evaluates the prefix in the order: tools -> system -> messages. Therefore, modifying a tool schema invalidates cached system prompts and messages downstream, while keeping tools and system static lets message queries reuse the cache.',
      hinglish:
        'Anthropic prompt cache prefix ko tools -> system -> messages order mein check karta hai. Isliye static tools aur system instructions upar rakhne chahiye aur dynamic user queries neeche.',
    },
    whyWrongSummary: {
      en: 'The other orders do not match Anthropic’s prefix cache hierarchy.',
      hinglish: 'Baaki sequences Anthropic ke cache prefix order se match nahi karte.',
    },
    tags: ['prompt-caching', 'hierarchy'],
  },
  {
    id: 'ccdvf-q29',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'Your RAG application passes 35,000 tokens of retrieved legal contracts alongside a 2-sentence question in the user message. Where should you place the retrieved documents relative to the question for the best recall?',
    options: [
      { id: 'a', text: 'Place the <documents> block at the TOP of the prompt and the user question at the BOTTOM' },
      { id: 'b', text: 'Put the question at the top and split the documents randomly across 5 assistant messages' },
      { id: 'c', text: 'Remove all XML tags and concatenate everything on one line' },
      { id: 'd', text: 'Put the 35,000-token contract inside stop_sequences' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Long-context benchmarks show stronger recall when queries follow the reference data.',
      hinglish: 'Long-context prompts mein documents upar aur main question neeche rakhne se recall kaafi improve hota hai.',
    },
    explanation: {
      en: 'Placing large reference documents at the top (wrapped in XML tags like <documents>) and putting the specific instructions/question at the end significantly boosts answer accuracy and also enables prompt caching of the documents.',
      hinglish:
        'Bade documents ko <documents> XML tag ke andar prompt ke TOP par aur apna question BOTTOM par rakhne se accuracy badhti hai aur documents ko prompt cache karna bhi easy hota hai.',
    },
    whyWrongSummary: {
      en: 'Splitting into fake assistant messages or removing XML tags hurts grounding; stop_sequences is for stop tokens.',
      hinglish: 'XML tags hatana ya assistant messages mein split karna accuracy kam karta hai.',
    },
    tags: ['long-context', 'rag', 'xml-tags'],
  },
  {
    id: 'ccdvf-q30',
    domainId: 'prompt-context',
    difficulty: 'foundational',
    questionText:
      'Why does Anthropic recommend using XML tags (such as <context>, <rules>, and <examples>) in complex prompts?',
    options: [
      { id: 'a', text: 'Claude is specifically trained to recognize XML tags as clear boundaries separating instructions, examples, and untrusted/reference data' },
      { id: 'b', text: 'The Messages API rejects requests that do not contain valid HTML/XML' },
      { id: 'c', text: 'XML tags automatically compress input tokens by 50%' },
      { id: 'd', text: 'XML tags disable temperature sampling' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think about clear structural parsing and preventing data from bleeding into instructions.',
      hinglish: 'XML tags instructions, examples aur retrieved data ke beech clean boundary banate hain.',
    },
    explanation: {
      en: 'XML tags give Claude unambiguous structural boundaries between system instructions, few-shot examples, and retrieved data, reducing misinterpretation and formatting errors.',
      hinglish:
        'Claude XML tags ko clear structural boundaries ki tarah samajhta hai—isse rules, examples aur input data aapas mein mix nahi hote.',
    },
    whyWrongSummary: {
      en: 'Plain text works fine in the API; XML tags do not compress tokens by 50% or disable temperature.',
      hinglish: 'API XML mandatory nahi karta aur na hi yeh tokens compress karta hai.',
    },
    tags: ['xml-tags', 'prompt-engineering'],
  },
  {
    id: 'ccdvf-q31',
    domainId: 'prompt-context',
    difficulty: 'scenario',
    questionText:
      'Your Python extraction pipeline relies on plain prompt instructions ("Output valid JSON only, no markdown fences"), yet occasionally Claude still wraps JSON in ```json fences or adds a polite intro sentence. How can you guarantee schema-valid JSON in production?',
    options: [
      { id: 'a', text: 'Use Structured Outputs / a forced tool schema (tool_choice={"type": "tool", ...}) backed by Pydantic validation' },
      { id: 'b', text: 'Add "I WILL FIRE YOU IF YOU USE MARKDOWN" to the prompt' },
      { id: 'c', text: 'Raise temperature to 1.0' },
      { id: 'd', text: 'Switch from Sonnet to Haiku without changing the prompt' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Constrain the output structure at the API/schema level instead of hoping prose instructions hold.',
      hinglish: 'Plain prompt ke bharose rehne ke bajaye API/schema level par output structure enforce karein.',
    },
    explanation: {
      en: 'Using Anthropic’s Structured Outputs / forced tool-use schema ensures Claude returns structured JSON matching your exact JSON Schema (which you can validate directly into a Pydantic model), eliminating markdown-fence surprises.',
      hinglish:
        'Structured Outputs ya forced tool schema use karne se Claude guaranteed valid JSON schema return karta hai jise aap seedha Pydantic model mein parse kar sakte hain—markdown backticks ki problem khatam ho jaati hai.',
    },
    whyWrongSummary: {
      en: 'Threats in prompts are unreliable; higher temperature makes formatting less predictable.',
      hinglish: 'Prompt mein dhamki likhna reliable nahi hai aur high temperature formatting aur bigadta hai.',
    },
    tags: ['structured-outputs', 'json', 'pydantic'],
  },
  {
    id: 'ccdvf-q32',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'You added cache_control={"type": "ephemeral"} to a 300-token system prompt, and your telemetry shows cache_creation_input_tokens == 0 and cache_read_input_tokens == 0. Why did caching not activate?',
    options: [
      { id: 'a', text: 'The prefix is below the minimum cacheable token threshold (1,024+ tokens)' },
      { id: 'b', text: 'System prompts cannot be cached; only user messages can' },
      { id: 'c', text: 'Caching requires temperature=0.5' },
      { id: 'd', text: 'Prompt caching only works in the Message Batches API' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Very short prompts do not meet the minimum token length required to create a cache entry.',
      hinglish: 'Bahut chhote prompts (jaise 300 tokens) minimum cacheable token threshold se kam hote hain.',
    },
    explanation: {
      en: 'Prompt caching requires a minimum number of tokens up to the breakpoint (1,024 to 4,096 tokens depending on the Claude model). Prompts under that threshold are processed normally without creating a cache entry.',
      hinglish:
        'Prompt caching activate hone ke liye breakpoint tak minimum tokens (model ke hisaab se 1,024–4,096 tokens) hone zaroori hain. 300 tokens par cache write nahi hota.',
    },
    whyWrongSummary: {
      en: 'System prompts and tools are prime candidates for caching; temperature and Batches are unrelated.',
      hinglish: 'System prompts aur tools caching ke main targets hote hain.',
    },
    tags: ['prompt-caching', 'minimum-tokens'],
  },
  {
    id: 'ccdvf-q33',
    domainId: 'prompt-context',
    difficulty: 'scenario',
    questionText:
      'A long-running coding assistant accumulates 140,000 tokens of back-and-forth file reads and test logs. Response quality starts degrading ("context rot") and latency climbs. Which technique preserves critical decisions while keeping context focused?',
    options: [
      { id: 'a', text: 'Context compaction: summarize completed phases, retain key decisions/file paths, and prune stale raw tool outputs' },
      { id: 'b', text: 'Duplicate the earliest 50,000 tokens at the end of every message' },
      { id: 'c', text: 'Set max_tokens=10 to force shorter answers' },
      { id: 'd', text: 'Disable system prompts altogether' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Replace noisy historical logs with a crisp, high-signal summary.',
      hinglish: 'Purane noisy tool logs hata kar important decisions aur file paths ki crisp summary rakhein.',
    },
    explanation: {
      en: 'Context compaction (like /compact in Claude Code or custom summarization in Python agents) distills completed work, architecture decisions, and modified file paths while discarding bulky intermediate tool dumps.',
      hinglish:
        'Context compaction purane noisy tool outputs ko hata kar key decisions aur modified file paths ki concise summary rakhta hai—isse context rot rukta hai aur latency kam hoti hai.',
    },
    whyWrongSummary: {
      en: 'Duplicating tokens worsens context bloat; max_tokens=10 truncates answers.',
      hinglish: 'Tokens duplicate karne se bloat aur badhega; max_tokens=10 output kaat dega.',
    },
    tags: ['compaction', 'context-engineering'],
  },
  {
    id: 'ccdvf-q34',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'When formatting a nuanced classification prompt (e.g., mapping ambiguous customer messages into 6 internal billing categories with strict edge-case rules), what consistently improves accuracy the most?',
    options: [
      { id: 'a', text: 'Providing 3–5 well-chosen few-shot <examples> demonstrating edge cases alongside clear category definitions' },
      { id: 'b', text: 'Removing all category definitions and letting Claude guess' },
      { id: 'c', text: 'Writing a 5,000-word essay without any examples' },
      { id: 'd', text: 'Setting max_tokens=1' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Showing concrete input/output edge cases beats abstract prose.',
      hinglish: 'Sirf lambe rules likhne ke bajaye 3–5 clear edge-case examples dikhana zyada effective hota hai.',
    },
    explanation: {
      en: 'Few-shot examples (<examples>) clarify boundary decisions and exact output format far better than verbose abstract instructions alone.',
      hinglish:
        '3–5 diverse few-shot <examples> dene se model edge-case boundaries aur exact format turant samajh jaata hai.',
    },
    whyWrongSummary: {
      en: 'Guessing hurts consistency; 5,000-word essays without examples leave edge cases ambiguous.',
      hinglish: 'Bina definitions ya examples ke model edge cases par confuse hoga.',
    },
    tags: ['few-shot', 'prompt-engineering'],
  },
  {
    id: 'ccdvf-q35',
    domainId: 'prompt-context',
    difficulty: 'foundational',
    questionText:
      'What is the default TTL (Time-To-Live) of an Anthropic ephemeral prompt cache breakpoint, and what happens when a cache hit occurs before expiry?',
    options: [
      { id: 'a', text: '5 minutes by default, and each cache hit refreshes the TTL timer (with an optional 1-hour TTL tier available)' },
      { id: 'b', text: '24 hours fixed, never refreshed' },
      { id: 'c', text: '5 seconds only' },
      { id: 'd', text: 'Forever until the API key is rotated' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Active traffic keeps the 5-minute cache warm automatically.',
      hinglish: 'Default 5 minute hota hai aur har cache hit par timer refresh ho jaata hai.',
    },
    explanation: {
      en: 'Standard ephemeral prompt caching has a 5-minute TTL that refreshes on every cache hit. Anthropic also offers an optional 1-hour extended TTL for workflows with longer gaps between requests.',
      hinglish:
        'Standard ephemeral cache ka TTL 5 minutes hota hai aur har cache hit par yeh refresh hota rehta hai. Slow-cadence jobs ke liye optional 1-hour TTL bhi available hai.',
    },
    whyWrongSummary: {
      en: 'The cache is not 5 seconds, 24h fixed, or permanent.',
      hinglish: 'TTL 5 seconds ya permanent nahi hota.',
    },
    tags: ['prompt-caching', 'ttl'],
  },
  {
    id: 'ccdvf-q36',
    domainId: 'prompt-context',
    difficulty: 'intermediate',
    questionText:
      'How many cache_control breakpoints can you place within a single Messages API request?',
    options: [
      { id: 'a', text: 'Up to 4 cache breakpoints' },
      { id: 'b', text: 'Only 1 breakpoint per account' },
      { id: 'c', text: 'Unlimited—one on every single word' },
      { id: 'd', text: 'Zero inside messages; only in HTTP headers' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Anthropic lets you mark up to four strategic boundaries (e.g., tools, system, static doc, conversation checkpoint).',
      hinglish: 'Ek request mein maximum 4 strategic breakpoints lagaye ja sakte hain.',
    },
    explanation: {
      en: 'Anthropic supports up to 4 cache_control breakpoints per request—allowing you to cache static tools, system prompt, reference docs, and an earlier conversation checkpoint independently.',
      hinglish:
        'Ek request mein up to 4 cache_control breakpoints laga sakte hain—jaise tools par, system prompt par, aur multi-turn conversation history ke checkpoint par.',
    },
    whyWrongSummary: {
      en: 'Breakpoints are placed inside content blocks/tools (up to 4), not HTTP headers or unlimited per word.',
      hinglish: 'Breakpoints maximum 4 hote hain aur request payload blocks mein lagte hain.',
    },
    tags: ['prompt-caching', 'breakpoints'],
  },
  {
    id: 'ccdvf-q37',
    domainId: 'prompt-context',
    difficulty: 'scenario',
    questionText:
      'In a QA assistant over internal company policies, Claude sometimes fabricates policy exceptions when the retrieved excerpts do not mention the topic. What prompt engineering change directly mitigates this hallucination?',
    options: [
      { id: 'a', text: 'Explicitly instruct Claude to ground answers strictly in <context>, cite exact snippets, and say "Not found in the provided policy" when absent' },
      { id: 'b', text: 'Increase temperature to 1.0 to encourage creativity' },
      { id: 'c', text: 'Tell Claude to always produce at least 500 words even if unsure' },
      { id: 'd', text: 'Remove the retrieved context and rely on pretraining knowledge' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Give Claude explicit permission to abstain and require inline grounding.',
      hinglish: 'Claude ko clearly bolein ki agar <context> mein jawab na mile toh "Not found" bole, guess na kare.',
    },
    explanation: {
      en: 'Giving Claude an explicit abstention path ("If the answer is not in <context>, state that you do not have that information") plus requiring grounded quotes drastically lowers hallucinations.',
      hinglish:
        'Abstention permission ("agar context mein nahi hai toh mana kar do") aur exact citation maangne se hallucination dramatically kam ho jaata hai.',
    },
    whyWrongSummary: {
      en: 'Higher temperature and forced 500-word minimums push the model to invent details.',
      hinglish: 'High temperature aur minimum word count model ko guess karne par majboor karte hain.',
    },
    tags: ['grounding', 'hallucination', 'rag'],
  },

  // =========================================================================
  // DOMAIN 4: Model Selection and Optimization (12% -> 9 questions)
  // =========================================================================
  {
    id: 'ccdvf-q38',
    domainId: 'model-selection',
    difficulty: 'scenario',
    questionText:
      'A high-traffic support portal classifies 2 million incoming chat messages per day into 5 simple intent categories with a strict <400ms latency budget. Which Claude model tier is the best fit?',
    options: [
      { id: 'a', text: 'Claude Haiku' },
      { id: 'b', text: 'Claude Opus with Extended Thinking enabled' },
      { id: 'c', text: 'Claude Sonnet with budget_tokens=16000' },
      { id: 'd', text: 'Running Opus and Sonnet in parallel voting for every message' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'High volume + simple classification + ultra-low latency + lowest cost.',
      hinglish: '2 million messages/day, simple classification aur <400ms speed ke liye kaunsa model sabse fast aur sasta hai?',
    },
    explanation: {
      en: 'Claude Haiku is optimized for ultra-low latency and high-throughput, cost-sensitive workloads like intent classification, routing, and simple extraction.',
      hinglish:
        'Claude Haiku ultra-low latency aur high-volume simple classification/routing ke liye bana hai—cost aur speed dono best milte hain.',
    },
    whyWrongSummary: {
      en: 'Opus and Extended Thinking add unnecessary seconds of latency and dramatically higher cost.',
      hinglish: 'Opus ya Extended Thinking lagane se latency aur cost dono bahut badh jayenge.',
    },
    tags: ['haiku', 'model-tiers', 'latency'],
  },
  {
    id: 'ccdvf-q39',
    domainId: 'model-selection',
    difficulty: 'intermediate',
    questionText:
      'A team runs an API call with thinking={"type": "enabled", "budget_tokens": 4000}, max_tokens=4000, and temperature=0.2. The API immediately returns a 400 InvalidRequestError. Why?',
    options: [
      { id: 'a', text: 'Both rules were violated: max_tokens must be strictly GREATER than budget_tokens, and custom temperature is not supported with Extended Thinking enabled' },
      { id: 'b', text: 'Extended Thinking only works in Claude Haiku' },
      { id: 'c', text: 'budget_tokens cannot exceed 100' },
      { id: 'd', text: 'thinking must be passed inside the messages list' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Thinking tokens share the max_tokens budget, and temperature has restrictions in thinking mode.',
      hinglish: 'Thinking tokens max_tokens ke andar count hote hain, aur thinking mode mein custom temperature allowed nahi hota.',
    },
    explanation: {
      en: 'When Extended Thinking is enabled, max_tokens covers BOTH thinking tokens and the final response—so max_tokens must exceed budget_tokens (e.g., max_tokens=8000, budget_tokens=4000). Additionally, temperature must remain at its default (do not pass custom values like 0.2).',
      hinglish:
        'Extended Thinking on hone par max_tokens ko budget_tokens se BADA rakhna zaroori hai (kyunki thinking + final answer dono usi mein aate hain), aur custom temperature (jaise 0.2) pass karne par API 400 error deta hai.',
    },
    whyWrongSummary: {
      en: 'Thinking is passed at top level, supports budgets >100, and is supported on Sonnet/Opus.',
      hinglish: 'thinking top-level parameter hai aur Sonnet/Opus par bade budgets support karta hai.',
    },
    tags: ['extended-thinking', 'parameters', 'debugging'],
  },
  {
    id: 'ccdvf-q40',
    domainId: 'model-selection',
    difficulty: 'foundational',
    questionText:
      'Why should production Python applications pin an exact dated model identifier (e.g., "claude-sonnet-4-5-20250929") instead of a floating alias?',
    options: [
      { id: 'a', text: 'It guarantees reproducible model behavior and prevents unannounced shifts until your team validates a newer snapshot against your eval suite' },
      { id: 'b', text: 'Floating aliases cost 10x more per token' },
      { id: 'c', text: 'Exact dates disable rate limits' },
      { id: 'd', text: 'Pinned models bypass safety filters' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think about regression stability in production.',
      hinglish: 'Production mein achanak output format ya behavior na badle isliye version pin karte hain.',
    },
    explanation: {
      en: 'Pinning an explicit dated snapshot ensures your prompts, parsers, and latency profiles remain stable in production; you upgrade deliberately only after running your evaluation suite against the new snapshot.',
      hinglish:
        'Exact dated snapshot pin karne se production behavior consistent rehta hai—aap naye version par tabhi upgrade karte hain jab evals pass ho jayein.',
    },
    whyWrongSummary: {
      en: 'Model pinning does not change pricing multipliers, rate limits, or safety policies.',
      hinglish: 'Pinning se pricing, rate limits ya safety policies bypass nahi hotin.',
    },
    tags: ['model-pinning', 'production'],
  },
  {
    id: 'ccdvf-q41',
    domainId: 'model-selection',
    difficulty: 'scenario',
    questionText:
      'Your engineering org uses Claude Opus for all customer-service summarization and routing, resulting in a $45,000/month bill. Testing shows 85% of tickets are routine FAQ queries, while 15% are complex multi-policy disputes. How can you cut costs by >60% without hurting accuracy on complex disputes?',
    options: [
      { id: 'a', text: 'Use Haiku for initial triage/routine FAQs and escalate only the 15% complex disputes to Sonnet/Opus (plus enable Prompt Caching)' },
      { id: 'b', text: 'Set max_tokens=20 on Opus for all tickets' },
      { id: 'c', text: 'Switch all complex disputes to regex matching' },
      { id: 'd', text: 'Disable system prompts to save input tokens' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Combine tiered model routing with prompt caching.',
      hinglish: 'Easy 85% cases Haiku se handle karwao aur sirf hard 15% Sonnet/Opus ko bhejo.',
    },
    explanation: {
      en: 'Model routing (Haiku for fast triage + simple FAQs, escalating complex disputes to Sonnet/Opus) combined with Prompt Caching on shared policy docs dramatically slashes cost while keeping top accuracy where it matters.',
      hinglish:
        'Tiered routing (Haiku routine cases ke liye, Sonnet/Opus sirf complex disputes ke liye) + shared policy docs par Prompt Caching lagane se quality maintain rehti hai aur bill 60%+ kam ho jaata hai.',
    },
    whyWrongSummary: {
      en: 'Truncating to 20 tokens ruins responses; regex cannot resolve complex policy disputes.',
      hinglish: '20 tokens par output cut karne se jawab kharab hoga aur regex complex disputes nahi samajh sakta.',
    },
    tags: ['cost-optimization', 'routing', 'model-tiers'],
  },
  {
    id: 'ccdvf-q42',
    domainId: 'model-selection',
    difficulty: 'intermediate',
    questionText:
      'When is Claude Opus the strongest model choice over Claude Haiku or Sonnet?',
    options: [
      { id: 'a', text: 'Complex multi-file architectural refactoring, deep research synthesis, or subtle root-cause debugging where reasoning depth outweighs speed' },
      { id: 'b', text: 'Real-time keystroke autocomplete in a text editor requiring <150ms responses' },
      { id: 'c', text: 'Simple binary yes/no spam filtering' },
      { id: 'd', text: 'Static JSON formatting of 2-field records' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Opus is Anthropic’s frontier reasoning tier.',
      hinglish: 'Opus sabse deep reasoning aur complex architecture tasks ke liye best hai.',
    },
    explanation: {
      en: 'Claude Opus excels at frontier intelligence tasks—complex architecture, deep scientific/legal synthesis, and subtle multi-step debugging—whereas Haiku/Sonnet win on latency-sensitive or high-volume routine tasks.',
      hinglish:
        'Claude Opus complex system design, deep research aur tricky debugging mein best perform karta hai; fast/high-volume routine tasks ke liye Haiku ya Sonnet better hain.',
    },
    whyWrongSummary: {
      en: 'Autocomplete, spam filtering, and tiny formatting tasks are best served by Haiku or Sonnet.',
      hinglish: 'Autocomplete aur spam filtering jaise fast/simple tasks ke liye Haiku zyada sahi hai.',
    },
    tags: ['opus', 'model-tiers'],
  },
  {
    id: 'ccdvf-q43',
    domainId: 'model-selection',
    difficulty: 'intermediate',
    questionText:
      'Which combination of optimization levers delivers the maximum unit-cost reduction for an offline nightly pipeline that runs the same 5,000-token rubric across 20,000 essays?',
    options: [
      { id: 'a', text: 'Message Batches API (50% off) + Prompt Caching on the 5,000-token rubric + choosing the smallest model tier (Haiku/Sonnet) that passes evals' },
      { id: 'b', text: 'Streaming API + Opus + Extended Thinking with budget_tokens=10000' },
      { id: 'c', text: 'Duplicating the rubric inside every message without cache_control' },
      { id: 'd', text: 'Running synchronous single-threaded Opus calls' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Stack all three Anthropic cost levers: right-sized model + caching + async batching.',
      hinglish: 'Teeno cost levers ko combine karein: right model tier + Prompt Caching + Message Batches API.',
    },
    explanation: {
      en: 'Because the pipeline is offline and repeats a 5,000-token rubric, stacking right-sized model selection, Prompt Caching, and the Message Batches API yields massive savings with zero quality penalty.',
      hinglish:
        'Offline bulk job mein right model tier + static rubric par Prompt Caching + Message Batches API (50% off) stack karne se sabse zyada cost savings milti hain.',
    },
    whyWrongSummary: {
      en: 'Streaming Opus with high thinking budgets maximizes cost instead of minimizing it.',
      hinglish: 'Streaming Opus + high thinking budget cost ko kai guna badha dega.',
    },
    tags: ['cost-optimization', 'batches-api', 'prompt-caching'],
  },
  {
    id: 'ccdvf-q44',
    domainId: 'model-selection',
    difficulty: 'foundational',
    questionText:
      'For a production coding agent that balances strong reasoning, reliable tool calling, fast response times, and moderate cost, which Claude model family is the standard default workhorse?',
    options: [
      { id: 'a', text: 'Claude Sonnet' },
      { id: 'b', text: 'Claude Haiku with temperature=1.0' },
      { id: 'c', text: 'Legacy Claude 2.0' },
      { id: 'd', text: 'An unpinned preview alias' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'The middle tier built specifically for production coding, agents, and balanced speed/intelligence.',
      hinglish: 'Coding aur production agents ke liye balanced intelligence aur speed wala default workhorse tier.',
    },
    explanation: {
      en: 'Claude Sonnet is Anthropic’s balanced workhorse model—delivering top-tier coding and agentic tool-use accuracy at fast speed and practical production cost.',
      hinglish:
        'Claude Sonnet coding, tool use aur production agents ke liye standard default workhorse hai—intelligence, speed aur cost ka best balance.',
    },
    whyWrongSummary: {
      en: 'Haiku is optimized for ultra-fast simple tasks; legacy models and unpinned aliases are discouraged in production.',
      hinglish: 'Haiku ultra-fast simple tasks ke liye hai aur legacy/unpinned models production mein avoid karne chahiye.',
    },
    tags: ['sonnet', 'model-tiers'],
  },
  {
    id: 'ccdvf-q45',
    domainId: 'model-selection',
    difficulty: 'scenario',
    questionText:
      'Your team wants to use temperature=0.0 to make deterministic SQL generation repeatable, while also wanting Extended Thinking enabled. How should you handle this?',
    options: [
      { id: 'a', text: 'Evaluate whether Extended Thinking is needed (without custom temperature) vs. standard generation with temperature=0.0, because custom temperature cannot be combined with Extended Thinking' },
      { id: 'b', text: 'Pass temperature=0.0 anyway; the SDK silently overrides it' },
      { id: 'c', text: 'Set budget_tokens=0 and temperature=0.0 together' },
      { id: 'd', text: 'Put temperature=0.0 inside the system prompt text' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Recall the API parameter restriction on Extended Thinking.',
      hinglish: 'Extended Thinking ke saath custom temperature API par allowed nahi hota—dono mein se task ke hisaab se choose karna padta hai.',
    },
    explanation: {
      en: 'Extended Thinking restricts custom temperature settings. Benchmark both approaches on your eval set: standard mode with temperature=0.0 for fast deterministic SQL, or Extended Thinking (default temperature) if multi-join reasoning benefits from a scratchpad.',
      hinglish:
        'Extended Thinking mein custom temperature set nahi kar sakte. Apne eval set par test karein ki standard mode + temperature=0.0 better hai ya Extended Thinking (default temperature).',
    },
    whyWrongSummary: {
      en: 'Passing temperature=0.0 with thinking enabled causes a 400 error; writing it in system prompt has no API effect.',
      hinglish: 'Thinking ke saath temperature=0.0 bhejne par 400 error aata hai.',
    },
    tags: ['extended-thinking', 'temperature'],
  },
  {
    id: 'ccdvf-q46',
    domainId: 'model-selection',
    difficulty: 'intermediate',
    questionText:
      'If a prompt already fits well within standard context limits and is a straightforward 1-step regex/JSON extraction, what happens if you unnecessarily turn on Extended Thinking with budget_tokens=8000?',
    options: [
      { id: 'a', text: 'Latency and output token billing increase significantly with little or no accuracy gain' },
      { id: 'b', text: 'Thinking tokens are completely free of charge' },
      { id: 'c', text: 'Response latency drops to 10ms' },
      { id: 'd', text: 'It automatically enables Prompt Caching' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Thinking tokens are billed as output tokens and take generation time.',
      hinglish: 'Thinking tokens output tokens ki tarah bill hote hain aur extra time bhi lete hain.',
    },
    explanation: {
      en: 'Thinking tokens add both generation latency and output-token cost. Turn Extended Thinking on selectively for hard multi-step reasoning, math, or complex debugging—not trivial extraction.',
      hinglish:
        'Thinking tokens time aur output billing dono badhate hain. Simple extraction tasks par Extended Thinking off rakhna chahiye.',
    },
    whyWrongSummary: {
      en: 'Thinking tokens are neither free nor instantaneous, and do not toggle caching.',
      hinglish: 'Thinking tokens free nahi hote aur latency kam nahi balki badhate hain.',
    },
    tags: ['extended-thinking', 'cost-optimization'],
  },
]

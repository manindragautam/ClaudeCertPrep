import type { Question } from '../../core/types'

export const questionsPart3: Question[] = [
  // =========================================================================
  // DOMAIN 5: Tools and MCP (Model Context Protocol) (10% -> 7 questions)
  // =========================================================================
  {
    id: 'ccdvf-q47',
    domainId: 'tools-mcp',
    difficulty: 'scenario',
    questionText:
      'Your Python MCP server using stdio transport works intermittently and crashes the host client with JSON parse errors whenever you call a specific tool. Looking at the code below, what is the root cause?',
    codeSnippet: {
      language: 'python',
      code: `@mcp.tool()
def fetch_customer(customer_id: str) -> dict:
    print(f"DEBUG: fetching {customer_id}")
    return db.get_customer(customer_id)`,
    },
    options: [
      { id: 'a', text: 'print() writes to stdout, corrupting the JSON-RPC protocol stream over stdio; logs must go to stderr or a file' },
      { id: 'b', text: 'MCP tools are not allowed to accept str arguments' },
      { id: 'c', text: 'FastMCP requires XML return values instead of dict' },
      { id: 'd', text: '@mcp.tool() must be named @mcp.resource()' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Over stdio transport, stdout is strictly reserved for MCP JSON-RPC frames.',
      hinglish: 'stdio MCP server mein stdout par sirf JSON-RPC messages chalte hain—print() use corrupt kar deta hai!',
    },
    explanation: {
      en: 'In an stdio MCP server, stdout is the JSON-RPC communication channel between server and client. Any print() statement writes plain text to stdout and breaks frame parsing. Always write debug logs to sys.stderr or a log file.',
      hinglish:
        'stdio MCP server mein stdout JSON-RPC protocol ke liye reserved hota hai. print() karne se plain text stdout mein chala jaata hai aur protocol crash ho jaata hai—debug logs hamesha sys.stderr ya file mein bhejein.',
    },
    whyWrongSummary: {
      en: 'FastMCP supports str parameters and dict returns natively.',
      hinglish: 'FastMCP mein str parameters aur dict return bilkul valid hain.',
    },
    tags: ['mcp', 'stdio', 'fastmcp', 'debugging'],
  },
  {
    id: 'ccdvf-q48',
    domainId: 'tools-mcp',
    difficulty: 'intermediate',
    questionText:
      'In the Model Context Protocol (MCP), which statement accurately describes the control model of its three core primitives?',
    options: [
      { id: 'a', text: 'Tools are model-controlled, Resources are application/client-controlled, and Prompts are user-controlled' },
      { id: 'b', text: 'Tools, Resources, and Prompts are all exclusively user-controlled' },
      { id: 'c', text: 'Resources execute SQL mutations while Tools only store static text' },
      { id: 'd', text: 'Prompts are only used by Anthropic’s billing server' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think about who initiates each primitive: Claude calls Tools, the host app attaches Resources, and the user invokes Prompts.',
      hinglish: 'Claude Tools chalata hai, Host app Resources attach karta hai, aur User Prompts select karta hai.',
    },
    explanation: {
      en: 'MCP defines three primitives with distinct control boundaries: Tools (model-controlled actions/queries), Resources (application-controlled read-only context like files or schemas), and Prompts (user-controlled reusable slash templates).',
      hinglish:
        'MCP ke 3 primitives hain: Tools (model decide karta hai kab chalana hai), Resources (app/client context mein attach karta hai), aur Prompts (user explicitly invoke karta hai).',
    },
    whyWrongSummary: {
      en: 'The other descriptions mix up MCP’s control boundaries.',
      hinglish: 'Baaki options MCP primitives ke control boundaries ko galat batate hain.',
    },
    tags: ['mcp', 'primitives'],
  },
  {
    id: 'ccdvf-q49',
    domainId: 'tools-mcp',
    difficulty: 'scenario',
    questionText:
      'When Claude calls a tool `get_weather(city="ZzzUnknown")`, your Python function raises a lookup error. How should your tool loop report this back to Claude so the conversation continues smoothly?',
    options: [
      { id: 'a', text: 'Return a tool_result block with matching tool_use_id, is_error=True, and a clear error message explaining how to recover' },
      { id: 'b', text: 'Send an empty user message {"role": "user", "content": ""}' },
      { id: 'c', text: 'Omit the tool_result block and ask a different question' },
      { id: 'd', text: 'Send role: "tool" without tool_use_id' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Anthropic API requires a tool_result matching tool_use_id and supports an explicit error flag.',
      hinglish: 'Har tool_use_id ke liye tool_result bhejna zaroori hai—failure par is_error=True use karein.',
    },
    explanation: {
      en: 'Every tool_use block MUST receive a corresponding tool_result with the exact tool_use_id. Setting is_error=True with actionable guidance lets Claude understand the failure and either ask the user or retry with corrected parameters.',
      hinglish:
        'Har tool_use_id ka tool_result wapas bhejna mandatory hai. Tool fail hone par is_error=True aur clear error text bhejne se Claude khud recover kar sakta hai ya user se sahi input maang sakta hai.',
    },
    whyWrongSummary: {
      en: 'Omitting tool_result or tool_use_id causes a 400 InvalidRequestError.',
      hinglish: 'tool_result ya tool_use_id skip karne par API 400 error deta hai.',
    },
    tags: ['tool-use', 'is_error', 'python-sdk'],
  },
  {
    id: 'ccdvf-q50',
    domainId: 'tools-mcp',
    difficulty: 'intermediate',
    questionText:
      'Your Python service must guarantee that Claude invokes a specific extraction tool `save_invoice` on the very next turn instead of replying with plain conversational prose. Which tool_choice setting enforces this?',
    options: [
      { id: 'a', text: 'tool_choice={"type": "tool", "name": "save_invoice"}' },
      { id: 'b', text: 'tool_choice={"type": "auto"}' },
      { id: 'c', text: 'tool_choice={"type": "none"}' },
      { id: 'd', text: 'tool_choice="optional"' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Use the forced-tool variant of tool_choice.',
      hinglish: 'Specific tool force karne ke liye tool_choice mein type: "tool" aur tool ka name pass karte hain.',
    },
    explanation: {
      en: 'tool_choice={"type": "tool", "name": "save_invoice"} forces Claude to emit a tool_use block for save_invoice. By contrast, "auto" lets Claude answer with text, "any" requires some tool, and "none" disables tool calls.',
      hinglish:
        '{"type": "tool", "name": "save_invoice"} Claude ko wahi specific tool call karne par force karta hai. "auto" par model plain text bhi de sakta hai.',
    },
    whyWrongSummary: {
      en: '"auto" may skip tools; "none" forbids tools; "optional" is not a valid option.',
      hinglish: '"auto" plain text de sakta hai aur "none" tools band kar deta hai.',
    },
    tags: ['tool_choice', 'messages-api'],
  },
  {
    id: 'ccdvf-q51',
    domainId: 'tools-mcp',
    difficulty: 'scenario',
    questionText:
      'Three engineering teams (using Claude Code, an internal Python Slack bot, and a web IDE) all need standardized access to your company’s internal Jira and Postgres read-only views. Should you build one-off custom function tools in each app or an MCP Server?',
    options: [
      { id: 'a', text: 'Build an MCP Server (using Streamable HTTP for shared remote hosting) so all clients connect through one standardized protocol' },
      { id: 'b', text: 'Copy-paste custom Python tool functions into all three repositories independently' },
      { id: 'c', text: 'Paste the entire Postgres database dump into every user’s system prompt' },
      { id: 'd', text: 'Ask developers to manually copy-paste Jira tickets into chat' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'MCP shines when multiple clients/teams share reusable integrations.',
      hinglish: 'Jab multiple clients (Claude Code, Slack bot, IDE) ko same integration chahiye, tab MCP server reusable standard deta hai.',
    },
    explanation: {
      en: 'Building an MCP server (over Streamable HTTP for shared remote access) lets Claude Code, Python agents, and other hosts reuse the exact same tools, auth, and resources without duplicating integration code.',
      hinglish:
        'Shared remote MCP server (Streamable HTTP) banane se Claude Code, Slack bot aur IDE sab ek hi standardized integration reuse kar sakte hain—har app mein alag code duplicate nahi karna padta.',
    },
    whyWrongSummary: {
      en: 'Copy-pasting across 3 repos creates maintenance drift; pasting a full DB dump violates context and security limits.',
      hinglish: 'Code copy-paste karne se maintenance double-triple hota hai aur DB dump prompt mein nahi daal sakte.',
    },
    tags: ['mcp', 'streamable-http', 'architecture'],
  },
  {
    id: 'ccdvf-q52',
    domainId: 'tools-mcp',
    difficulty: 'foundational',
    questionText:
      'When should you choose stdio transport vs. Streamable HTTP transport for an MCP server?',
    options: [
      { id: 'a', text: 'Use stdio for local single-user subprocesses (e.g., CLI/IDE tools on the developer machine); use Streamable HTTP for remote multi-user cloud services' },
      { id: 'b', text: 'Use stdio for public internet APIs and Streamable HTTP only for local files' },
      { id: 'c', text: 'stdio only works in JavaScript, never in Python' },
      { id: 'd', text: 'Streamable HTTP cannot carry JSON-RPC messages' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Local subprocess = stdin/stdout; remote shared service = HTTP.',
      hinglish: 'Local laptop/CLI process ke liye stdio, aur remote cloud server ke liye Streamable HTTP.',
    },
    explanation: {
      en: 'stdio launches the MCP server as a local child process communicating over standard input/output (zero network ports needed). Streamable HTTP serves remote, centrally hosted MCP servers accessible across teams over HTTPS with OAuth/bearer auth.',
      hinglish:
        'stdio local subprocess ke roop mein chalta hai (CLI/IDE ke liye fast aur simple), jabki Streamable HTTP remote shared cloud services ke liye HTTPS par chalta hai.',
    },
    whyWrongSummary: {
      en: 'Python FastMCP supports both stdio and Streamable HTTP transports.',
      hinglish: 'Python FastMCP dono stdio aur Streamable HTTP transports support karta hai.',
    },
    tags: ['mcp', 'transports', 'stdio', 'http'],
  },
  {
    id: 'ccdvf-q53',
    domainId: 'tools-mcp',
    difficulty: 'intermediate',
    questionText:
      'Your Python agent has 12 custom tools, and Claude frequently confuses `search_users_v1` with `lookup_account_details`, passing the wrong ID format. What is the highest-leverage fix?',
    options: [
      { id: 'a', text: 'Write crystal-clear, distinct tool descriptions, unambiguous parameter descriptions/formats in input_schema, and consolidate overlapping tools' },
      { id: 'b', text: 'Add 20 more similar search tools so Claude has more options' },
      { id: 'c', text: 'Shorten tool descriptions to 1 word each to save tokens' },
      { id: 'd', text: 'Set temperature=1.0 so Claude explores randomly' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Tool selection accuracy depends heavily on schema clarity and avoiding overlapping tools.',
      hinglish: 'Overlapping tools ko merge karo aur descriptions + input_schema bilkul clear likho.',
    },
    explanation: {
      en: 'Anthropic emphasizes investing just as much effort in tool definitions (ACI: Agent-Computer Interface) as in prompts—clear docstrings, explicit parameter format examples, and eliminating redundant/overlapping tools.',
      hinglish:
        'Tool definitions (descriptions, parameter examples, aur duplicate tools hatana) improve karne se model turant sahi tool aur sahi ID format pick karne lagta hai.',
    },
    whyWrongSummary: {
      en: 'Adding overlapping tools or 1-word descriptions increases confusion.',
      hinglish: 'Aur zyada similar tools add karne ya 1-word description rakhne se confusion aur badhega.',
    },
    tags: ['tool-design', 'input_schema'],
  },

  // =========================================================================
  // DOMAIN 6: Eval, Testing, and Debugging (10% -> 7 questions)
  // =========================================================================
  {
    id: 'ccdvf-q54',
    domainId: 'eval-debugging',
    difficulty: 'scenario',
    questionText:
      'You are building an evaluation suite for a Python service that extracts invoice line items into a strict JSON format and also writes a 2-sentence polite customer summary. Which grading strategy is best?',
    options: [
      { id: 'a', text: 'Code-based deterministic assertions (JSON schema, math totals) for the extracted fields + a human-calibrated LLM-as-a-judge rubric for summary tone/faithfulness' },
      { id: 'b', text: 'Only ask Claude "Does this look good?" without a rubric' },
      { id: 'c', text: 'Only check string length > 10 characters' },
      { id: 'd', text: 'Skip evals and rely on manual spot checks in production' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Match deterministic checks to objective structure/math, and calibrated model grading to subjective prose.',
      hinglish: 'JSON aur math ke liye deterministic code checks lagao, aur summary tone/faithfulness ke liye calibrated LLM judge.',
    },
    explanation: {
      en: 'Combine grading methods by strength: use fast, deterministic Python checks (JSON schema, arithmetic totals) wherever an exact ground truth exists, and a calibrated LLM-as-a-judge with explicit rubric criteria for open-ended prose quality.',
      hinglish:
        'Objective checks (JSON validity, line-item math) ke liye code-based deterministic tests best hain, aur prose quality/faithfulness ke liye clear rubric wala calibrated LLM judge.',
    },
    whyWrongSummary: {
      en: 'Vague self-checks and string-length heuristics miss real regressions.',
      hinglish: 'Bina rubric ke "looks good" check karna ya string length dekhna real bugs pakad nahi paata.',
    },
    tags: ['evals', 'graders', 'llm-judge'],
  },
  {
    id: 'ccdvf-q55',
    domainId: 'eval-debugging',
    difficulty: 'scenario',
    questionText:
      'After deploying a new system prompt, your error rate jumps. Checking the trace logs reveals HTTP 400 errors with message: "messages.2: tool_use ids were found without tool_result blocks immediately after". Is this a model fault or an integration fault?',
    options: [
      { id: 'a', text: 'An integration/application code fault—the Python loop failed to append a matching tool_result block after an assistant tool_use turn' },
      { id: 'b', text: 'A model hallucination caused by temperature being too low' },
      { id: 'c', text: 'A Prompt Caching TTL expiry' },
      { id: 'd', text: 'A Claude Code CLAUDE.md syntax warning' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'HTTP 400 message structure errors happen before the model even generates a token.',
      hinglish: 'HTTP 400 structure error ka matlab Python code ne invalid messages array bheja hai—yeh integration bug hai.',
    },
    explanation: {
      en: 'Diagnosing seams means distinguishing transport/payload bugs from model output issues. Here, the application constructed an invalid messages array where a tool_use block was not immediately followed by its tool_result—a pure Python integration bug.',
      hinglish:
        'Trace mein HTTP 400 "tool_use without tool_result" clearly dikhata hai ki Python application code ne messages history sahi append nahi ki—yeh model quality bug nahi, integration bug hai.',
    },
    whyWrongSummary: {
      en: 'Model temperature, cache TTL, and CLAUDE.md do not trigger missing tool_result 400 errors.',
      hinglish: 'Temperature ya cache TTL se tool_result missing ka 400 error nahi aata.',
    },
    tags: ['debugging', 'seams', 'tool_result'],
  },
  {
    id: 'ccdvf-q56',
    domainId: 'eval-debugging',
    difficulty: 'intermediate',
    questionText:
      'Why must a Model-Graded Evaluation (LLM-as-a-judge) be calibrated against a sample of human-labeled examples before trusting its automated scores?',
    options: [
      { id: 'a', text: 'To verify the judge aligns with human domain standards and catch systematic judge biases (like verbosity bias or position bias)' },
      { id: 'b', text: 'Because the Anthropic API refuses to run LLM judges without a human signature header' },
      { id: 'c', text: 'Human calibration reduces prompt token count to zero' },
      { id: 'd', text: 'To convert Haiku into Opus automatically' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'LLM judges can favor longer answers or specific option positions unless checked against human ground truth.',
      hinglish: 'LLM judges kabhi-kabhi lambe answers ya pehle option ko bias karte hain—human calibration se alignment verify hota hai.',
    },
    explanation: {
      en: 'LLM judges can suffer from verbosity bias, leniency, or position bias in pairwise comparisons. Comparing judge scores against a human-reviewed subset ensures your automated eval metric genuinely reflects real quality.',
      hinglish:
        'LLM-as-a-judge mein verbosity bias ya position bias aa sakta hai. Human-reviewed samples se calibrate karne par confirm hota hai ki judge sahi cheez score kar raha hai.',
    },
    whyWrongSummary: {
      en: 'The API imposes no signature header, and calibration does not eliminate tokens or upgrade models.',
      hinglish: 'API koi signature header nahi maangta aur calibration tokens zero nahi karta.',
    },
    tags: ['evals', 'calibration', 'human-eval'],
  },
  {
    id: 'ccdvf-q57',
    domainId: 'eval-debugging',
    difficulty: 'foundational',
    questionText:
      'What makes a "golden evaluation dataset" effective for regression testing before upgrading a model snapshot or editing a system prompt?',
    options: [
      { id: 'a', text: 'Representative real-world inputs paired with tricky edge cases, adversarial inputs, and clear expected behaviors/criteria' },
      { id: 'b', text: '3 identical easy happy-path examples written once' },
      { id: 'c', text: 'Random gibberish strings with no expected outputs' },
      { id: 'd', text: 'Only the examples where the current prompt already scores 100%' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'An eval set must cover realistic distributions AND failure-prone boundary cases.',
      hinglish: 'Golden dataset mein normal real inputs ke saath edge cases aur tricky failures bhi hone chahiye.',
    },
    explanation: {
      en: 'A strong golden dataset reflects production traffic plus known failure modes (ambiguous phrasing, missing fields, long docs, adversarial inputs) so regressions are caught before users see them.',
      hinglish:
        'Achha golden dataset real traffic + hard edge cases + adversarial inputs cover karta hai taaki prompt ya model update karte hi regressions pehle hi pakad mein aa jayein.',
    },
    whyWrongSummary: {
      en: 'Three easy examples hide regressions on boundary cases.',
      hinglish: 'Sirf 3 easy happy-path examples real bugs aur regressions ko chhupa dete hain.',
    },
    tags: ['golden-dataset', 'regression-testing'],
  },
  {
    id: 'ccdvf-q58',
    domainId: 'eval-debugging',
    difficulty: 'scenario',
    questionText:
      'You swap a prompt from Claude Sonnet to a smaller model to save money, and end-to-end eval pass rates drop from 94% to 71%. Checking failed traces shows the model keeps outputting prose instead of calling your JSON tool. What should you do next?',
    options: [
      { id: 'a', text: 'Inspect the traces—add tool_choice forcing or refine tool descriptions/examples, and re-run the golden eval set before shipping' },
      { id: 'b', text: 'Ship to production anyway and turn off logging' },
      { id: 'c', text: 'Delete the failing cases from the golden dataset so pass rate reads 100%' },
      { id: 'd', text: 'Add random sleep(5) delays between calls' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Use trace diagnosis + targeted fix + re-run the same regression benchmark.',
      hinglish: 'Traces dekh kar root cause fix karo (tool_choice / clear schema/examples) aur same golden dataset dobara run karo.',
    },
    explanation: {
      en: 'Systematic debugging uses eval failures to pinpoint why the new configuration failed (here, skipping tool calls), applies a targeted fix (tool_choice or clearer tool prompts/examples), and re-validates on the unchanged golden dataset.',
      hinglish:
        'Traces se root cause pakad kar targeted fix lagayein (jaise tool_choice ya clearer examples) aur unchanged golden dataset par dobara verify karein—failing tests delete karna cheat hai!',
    },
    whyWrongSummary: {
      en: 'Shipping broken changes or deleting failing eval cases invalidates testing.',
      hinglish: 'Failing test cases delete karna ya broken model ship karna reliability destroy karta hai.',
    },
    tags: ['regression-testing', 'debugging', 'tool-use'],
  },
  {
    id: 'ccdvf-q59',
    domainId: 'eval-debugging',
    difficulty: 'intermediate',
    questionText:
      'In a pairwise LLM-as-a-judge eval comparing Prompt A vs. Prompt B, the judge almost always picks whichever response appears FIRST in the prompt. What is this flaw called and how do you fix it?',
    options: [
      { id: 'a', text: 'Position bias—fix it by running each comparison twice with A/B order swapped and averaging or checking consistency' },
      { id: 'b', text: 'Rate-limit throttling—fix it by switching to Message Batches' },
      { id: 'c', text: 'Token truncation—fix it by reducing max_tokens' },
      { id: 'd', text: 'Prompt injection—fix it by removing XML tags' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Order sensitivity in pairwise judging is a well-known evaluation artifact.',
      hinglish: 'Judge pehle dikhe option ko prefer kare toh use position bias kehte hain—order swap karke test karne se yeh fix hota hai.',
    },
    explanation: {
      en: 'Position bias occurs when an LLM judge favors the first (or second) candidate regardless of quality. Swapping the A/B presentation order across runs neutralizes positional preference.',
      hinglish:
        'Position bias mein judge candidate order se influence hota hai. A vs B aur B vs A dono orders mein run karke consistency check karne se yeh bias khatam hota hai.',
    },
    whyWrongSummary: {
      en: 'This is an evaluation bias, not rate limiting, truncation, or injection.',
      hinglish: 'Yeh eval judgment bias hai, rate-limit ya truncation bug nahi.',
    },
    tags: ['position-bias', 'llm-judge', 'evals'],
  },
  {
    id: 'ccdvf-q60',
    domainId: 'eval-debugging',
    difficulty: 'intermediate',
    questionText:
      'Which telemetry fields are MOST helpful to log per agent turn when debugging why an agent took unexpected steps or exceeded latency SLAs?',
    options: [
      { id: 'a', text: 'Trace/turn ID, model ID, stop_reason, tool names & sanitized inputs/outputs, latency ms, and usage tokens (including cache read/write)' },
      { id: 'b', text: 'Only the HTTP 200 status code with no payload or timing info' },
      { id: 'c', text: 'The raw ANTHROPIC_API_KEY in plaintext alongside user passwords' },
      { id: 'd', text: 'Only the final user-facing sentence without intermediate tool steps' },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Full turn-level observability—minus secrets/PII.',
      hinglish: 'Har turn ka trace ID, model, stop_reason, tool calls, latency aur token usage log karein (bina API key ya PII leak kiye).',
    },
    explanation: {
      en: 'Comprehensive sanitized tracing (turn ID, model, stop_reason, tool sequence, token counts, latency) lets you reconstruct every agent decision seam without exposing secrets or raw PII.',
      hinglish:
        'Sanitized turn-level traces (model, stop_reason, tool sequence, latency, usage tokens) se har step debug karna easy hota hai aur secrets bhi safe rehte hain.',
    },
    whyWrongSummary: {
      en: 'Logging plaintext API keys is dangerous; logging only HTTP 200 or final text hides tool-loop failures.',
      hinglish: 'API key log karna dangerous hai aur sirf final text log karne se tool loop ke bugs nahi dikhte.',
    },
    tags: ['tracing', 'observability', 'debugging'],
  },
]

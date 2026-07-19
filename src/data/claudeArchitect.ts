import type { Course } from '../types';

/**
 * Claude Architect Foundations — building applications with the Claude API.
 * Story frame: the player is the newly appointed Architect of the Atelier,
 * a workshop where minds are woven into machines.
 */
export const claudeArchitectCourse: Course = {
  id: 'claude-architect',
  title: 'Claude Architect Foundations',
  emoji: '🧠',
  tagline: 'Master the Atelier: build real applications on the Claude API.',
  world: {
    name: 'The Atelier of Minds',
    heroRole: 'Claude Architect',
    narratorVoice: 'Ariadne, keeper of the Atelier',
  },
  domains: [
    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 1 · MODELS & THE MESSAGES API
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'ca-d1',
      title: 'Models & the Messages API',
      examWeight: 'Domain 1 · Foundations',
      storyIntro:
        'The Atelier holds a family of minds, each with different strengths and prices. Ariadne greets you: "Before you build anything, learn who the minds are — and the one door through which all requests pass."',
      bossName: 'The Mismatched Golem',
      bossIntro:
        'A lumbering construct built by an architect who picked models at random and forgot the API is stateless. It creaks with wasted cost and forgotten conversations.',
      chapters: [
        {
          id: 'ca-d1c1',
          title: 'The Family of Minds',
          storyHook:
            'Four doors line the Atelier hall, each opening to a different mind. Ariadne: "Choose by the work, not by habit. The strongest mind for the hardest work; the swiftest for the simplest."',
          scenes: [
            {
              narrative:
                'Behind the grandest door sits Opus, the master craftsman. Beside it, Sonnet balances speed and skill, and Haiku darts about answering simple questions in a blink. A sealed door marked Fable opens only for the most demanding quests.',
              concept: {
                tag: 'model-family',
                title: 'Choosing a Claude model',
                explanation:
                  'Claude Opus (claude-opus-4-8, $5/$25 per million tokens) is the default for demanding work: complex reasoning, long agentic tasks. Claude Sonnet (claude-sonnet-5, $3/$15) balances intelligence, speed, and cost for high-volume production. Claude Haiku (claude-haiku-4-5, $1/$5) is fastest and cheapest for simple tasks like classification. Claude Fable 5 is the most capable model for the very hardest reasoning. Most models have a 1M-token context window; Haiku has 200K.',
                eli10:
                  'It\'s like picking a helper: the master craftsman for hard puzzles (Opus), the quick all-rounder for everyday jobs (Sonnet), and the speedy messenger for tiny errands (Haiku). You don\'t hire the master craftsman to lick stamps.',
                keyPoints: [
                  'Opus = hardest reasoning and agentic work (default choice)',
                  'Sonnet = balanced cost/speed for high-volume production',
                  'Haiku = fast + cheap for simple tasks (classification, routing)',
                  'Price scales with capability — match the model to the task',
                ],
              },
            },
            {
              narrative:
                'You approach the single great door every request enters: the Messages Gate. Ariadne warns: "The gate has no memory. Every visit, you must carry the whole conversation with you."',
              concept: {
                tag: 'messages-api',
                title: 'The Messages API is stateless',
                explanation:
                  'Everything goes through POST /v1/messages. The API is stateless: it remembers nothing between calls, so you resend the full conversation history every time. Messages alternate user/assistant roles and the first must be user. The system prompt is a separate top-level parameter that sets behavior, and max_tokens (required) caps the output length.',
                eli10:
                  'The gatekeeper has amnesia. Every time you visit, you must retell the WHOLE story so far — he combines your retelling with your new question. The "system prompt" is a note pinned to his desk telling him how to behave.',
                keyPoints: [
                  'Stateless: resend the full message history on every call',
                  'Roles alternate user/assistant; first message is user',
                  'system = top-level behavior instructions, not a message role you start with',
                  'max_tokens is required and caps output (thinking + text)',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d1c1q1',
              type: 'matching',
              difficulty: 'core',
              prompt: 'Match each workload to the most cost-effective suitable model.',
              pairs: [
                { left: 'Tag support tickets as positive/negative', right: 'Claude Haiku (fast, cheap)' },
                { left: 'High-volume production chat assistant', right: 'Claude Sonnet (balanced)' },
                { left: 'Multi-hour autonomous code refactor', right: 'Claude Opus (most capable Opus-tier)' },
                { left: 'The single hardest reasoning problems', right: 'Claude Fable 5 (most capable)' },
              ],
              conceptTag: 'model-family',
              explanation:
                'Match capability to need: Haiku for simple classification, Sonnet for balanced production traffic, Opus for demanding agentic work, Fable for the frontier.',
              eli10:
                'Messenger for errands, all-rounder for daily work, master craftsman for hard builds, and the legendary mind for impossible puzzles.',
            },
            {
              id: 'ca-d1c1q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Your chatbot answers a user, then the user replies. Your next API call contains ONLY the new user message. What happens?',
              options: [
                'Claude remembers the conversation server-side and answers in context',
                'Claude sees only the new message — the API is stateless, so all prior context is gone',
                'The API returns an error demanding the history',
                'Claude automatically fetches the previous conversation by session ID',
              ],
              correctIndex: 1,
              conceptTag: 'messages-api',
              explanation:
                'Gotcha: there is no server-side conversation memory and no session ID. The request succeeds, but Claude has no idea what was said before — your app must resend the full history each call.',
              eli10:
                'The gatekeeper has amnesia — if you don\'t retell the story, he\'s meeting you for the first time. He won\'t complain; he just won\'t know you.',
            },
            {
              id: 'ca-d1c1q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'You want Claude to always answer as a formal legal assistant across an entire conversation. Where does that instruction belong?',
              options: [
                'Repeated at the start of every user message',
                'In the top-level system parameter',
                'In a message with role "assistant"',
                'In the max_tokens parameter',
              ],
              correctIndex: 1,
              conceptTag: 'messages-api',
              explanation:
                'The system parameter is the dedicated place for persistent behavior instructions — it applies to the whole conversation and keeps user messages clean.',
              eli10:
                'Pin the "how to behave" note to the gatekeeper\'s desk once, instead of shouting it before every question.',
            },
            {
              id: 'ca-d1c1q4',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Which TWO changes reduce cost the most for a pipeline that runs millions of simple yes/no moderation checks daily on Claude Opus?',
              options: [
                'Switch the task to Claude Haiku — it handles simple classification at a fraction of the price',
                'Use the Batch API for non-urgent volume (50% discount)',
                'Increase max_tokens to give better answers',
                'Add more detail to every prompt',
              ],
              correctIndices: [0, 1],
              conceptTag: 'model-family',
              explanation:
                'Simple classification is Haiku\'s home turf (~5x cheaper than Opus), and the Batch API halves the price again for workloads that can wait. Bigger outputs and longer prompts only add cost.',
              eli10:
                'Don\'t pay the master craftsman to sort mail — hire the messenger, and hand him the whole sack at the overnight discount.',
            },
          ],
        },
        {
          id: 'ca-d1c2',
          title: 'The Voice of the Machine',
          storyHook:
            'Deep in the Atelier, minds think before they speak, and long answers flow like thread from a loom. Ariadne: "Learn to hear the mind as it weaves — and to read the mark it leaves when it stops."',
          scenes: [
            {
              narrative:
                'You watch a mind pause, eyes closed, before answering a hard riddle. Ariadne: "Modern minds decide for themselves how deeply to think. You only choose how much effort the task deserves."',
              concept: {
                tag: 'thinking-effort',
                title: 'Adaptive thinking & effort',
                explanation:
                  'Modern Claude models use adaptive thinking (thinking: {type: "adaptive"}) — the model decides when and how much to reason internally before answering. The old fixed "thinking budget" (budget_tokens) is deprecated/removed on current models. You steer depth with output_config.effort: low, medium, high, or max — higher effort means deeper reasoning, more tokens, more latency.',
                eli10:
                  'Instead of telling your friend "think for exactly 3 minutes," you say "this one\'s important, take it seriously" or "quick answer is fine" — and they decide how long to actually think. That dial is called effort.',
                keyPoints: [
                  'Adaptive thinking: the model chooses when/how much to think',
                  'Fixed budget_tokens is deprecated on current models',
                  'effort (low→max) is the depth/cost/latency dial',
                  'Thinking tokens count toward max_tokens and are billed',
                ],
              },
            },
            {
              narrative:
                'A long tapestry answer begins to emerge thread by thread rather than appearing all at once. When the loom halts, it stamps a wax seal explaining WHY it stopped.',
              concept: {
                tag: 'streaming-stop',
                title: 'Streaming & stop reasons',
                explanation:
                  'Streaming delivers the response token-by-token as server-sent events — essential for chat UX and required in practice for large max_tokens (long non-streaming requests hit HTTP timeouts). Every response carries a stop_reason: end_turn (finished naturally), max_tokens (hit the cap — likely truncated!), tool_use (Claude wants to call a tool), or refusal (declined for safety). Always check it before trusting the output.',
                eli10:
                  'Streaming is watching the letter being written line by line instead of waiting for the whole envelope. And every letter ends with a wax stamp: "I finished", "I ran out of paper", "I need a tool first", or "I won\'t answer this". Read the stamp!',
                keyPoints: [
                  'Stream for chat UX and for any large max_tokens request',
                  'end_turn = complete; max_tokens = truncated — check it!',
                  'tool_use = execute the tool and continue the loop',
                  'refusal = declined; don\'t blindly read content',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d1c2q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each stop_reason to what your code should do.',
              pairs: [
                { left: 'end_turn', right: 'Response is complete — use it' },
                { left: 'max_tokens', right: 'Output was truncated — raise the cap or stream' },
                { left: 'tool_use', right: 'Run the requested tool, send the result back' },
                { left: 'refusal', right: 'Claude declined — handle gracefully, don\'t retry blindly' },
              ],
              conceptTag: 'streaming-stop',
              explanation:
                'stop_reason is the response\'s exit code. Each value demands different handling — especially max_tokens, which silently truncates if ignored.',
              eli10:
                'Read the wax stamp: "done", "ran out of paper", "need my toolbox", or "not answering that."',
            },
            {
              id: 'ca-d1c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A developer sets temperature=0 on an older model "to guarantee the exact same output every time" for their test suite. What\'s the truth?',
              options: [
                'Correct — temperature 0 makes outputs perfectly deterministic',
                'Temperature 0 reduces randomness but never guaranteed identical outputs — and the newest models don\'t accept sampling parameters at all',
                'Temperature must be 0 for JSON output',
                'Temperature only affects the speed of the response',
              ],
              correctIndex: 1,
              conceptTag: 'thinking-effort',
              explanation:
                'Gotcha: temperature=0 never guaranteed byte-identical outputs, and current models (Opus 4.7+, Sonnet 5) reject temperature/top_p/top_k entirely — you steer behavior with prompting, not sampling knobs.',
              eli10:
                'Turning the "randomness dial" to zero made answers more similar, not photocopies. And the newest minds don\'t even have that dial — you guide them with words instead.',
            },
            {
              id: 'ca-d1c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A report-generation request needs ~50,000 output tokens. Non-streaming calls keep timing out. Best practice?',
              options: [
                'Retry harder with a bigger timeout forever',
                'Use streaming and collect the final message — large outputs should always stream',
                'Split into 500 tiny requests of 100 tokens each',
                'Lower max_tokens to 1,000 so it finishes fast',
              ],
              correctIndex: 1,
              conceptTag: 'streaming-stop',
              explanation:
                'Long generations hold an HTTP connection open for minutes; streaming keeps data flowing so nothing times out, and SDK helpers still hand you the complete final message.',
              eli10:
                'Instead of waiting silently at the door for a giant letter (and giving up), have the writer slide each page under the door as it\'s finished.',
            },
            {
              id: 'ca-d1c2q4',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'For a latency-sensitive autocomplete feature, which effort setting makes sense?',
              options: [
                'max — always use maximum intelligence',
                'low — fast, cheap, and the task isn\'t intelligence-sensitive',
                'Effort doesn\'t exist; use budget_tokens',
                'high, because autocomplete is the hardest problem in CS',
              ],
              correctIndex: 1,
              conceptTag: 'thinking-effort',
              explanation:
                'Effort trades depth for speed and cost. Autocomplete needs speed, not deep reasoning — low effort fits. Save high/max for genuinely hard tasks.',
              eli10:
                'You don\'t ask someone to meditate for an hour before finishing your sentence. Quick tasks get the quick setting.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'ca-d1b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Mismatched Golem runs Opus at effort max for every "what\'s your refund policy?" question, doesn\'t stream, and truncates answers. Which combination fixes all three wounds?',
          options: [
            'More Opus, more effort, more retries',
            'Route simple FAQs to Haiku at low effort, stream responses, and check stop_reason for max_tokens truncation',
            'Switch everything to the Batch API for instant chat replies',
            'Remove max_tokens so answers can\'t truncate',
          ],
          correctIndex: 1,
          conceptTag: 'model-family',
          explanation:
            'Model routing (cheap model for cheap questions), streaming for responsiveness, and stop_reason checks for truncation are the three core hygiene practices. Batch is for offline work, and max_tokens is required.',
          eli10:
            'Send errands to the messenger, watch the letter arrive line by line, and always read the wax stamp at the end.',
        },
        {
          id: 'ca-d1b2',
          type: 'ordering',
          difficulty: 'advanced',
          prompt:
            'Rebuild the Golem\'s broken chat loop. Put the steps of one correct conversation turn in order.',
          items: [
            'Append the new user message to the stored history',
            'Send system prompt + FULL history to the Messages API',
            'Check stop_reason on the response',
            'Append the assistant response to history for the next turn',
          ],
          conceptTag: 'messages-api',
          explanation:
            'Because the API is stateless, your app owns the history: append the user turn, send everything, validate the stop reason, then store the assistant turn so the next call has full context.',
          eli10:
            'Add the new page to the storybook, read the WHOLE book to the amnesiac gatekeeper, check his wax stamp, then paste his reply into the book for next time.',
        },
        {
          id: 'ca-d1b3',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Golem mutters model "facts". Which TWO are actually TRUE?',
          options: [
            'Most current Claude models have a 1M-token context window',
            'Haiku is more capable than Opus because it\'s newer-sounding',
            'The Batch API processes requests at a 50% discount for non-urgent work',
            'The system prompt must be sent as the first user message',
          ],
          correctIndices: [0, 2],
          conceptTag: 'model-family',
          explanation:
            'Gotcha: capability follows the tier (Opus > Sonnet > Haiku), not the name\'s vibe, and system is a dedicated top-level parameter — never a user message. The 1M context and 50% batch discount are real.',
          eli10:
            'The giant library and the overnight half-price sack are real. But the messenger isn\'t stronger than the master, and the behavior note gets pinned to the desk — not slipped in as your first question.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 2 · PROMPTING & CONTEXT
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'ca-d2',
      title: 'Prompting, Structure & Caching',
      examWeight: 'Domain 2 · The Craft',
      storyIntro:
        'The minds are willing, but sloppy instructions weave sloppy cloth. Ariadne: "Now learn to ask precisely, to demand shapes the machine can parse — and to stop paying full price for the same thread twice."',
      bossName: 'The Cache Phantom',
      bossIntro:
        'An invisible thief who feeds on wasted tokens. Every timestamp you carelessly stitch into a prompt, every reshuffled instruction, feeds it. Starve it with byte-perfect prefixes.',
      chapters: [
        {
          id: 'ca-d2c1',
          title: 'The Art of the Ask',
          storyHook:
            'Two apprentices ask the same mind for help. One gets gold, one gets mush. The only difference was the asking.',
          scenes: [
            {
              narrative:
                'Ariadne shows you the first apprentice\'s scroll: role, context, explicit rules, and examples of the desired output. The second\'s scroll just says "make it good".',
              concept: {
                tag: 'prompting',
                title: 'Prompting fundamentals',
                explanation:
                  'Good prompts are explicit: state the role and goal in the system prompt, give context, spell out rules and edge cases, and show examples (few-shot) of ideal outputs. Modern Claude models follow instructions literally and closely — vague prompts produce vague results, and overly aggressive ALL-CAPS commands ("CRITICAL: YOU MUST") tend to over-trigger. Say what you want plainly and precisely.',
                eli10:
                  'Telling a super-literal genie "make me a sandwich" gets you A sandwich. Telling it "peanut butter and strawberry jam on toasted wheat bread, cut diagonally, no crusts" gets you YOUR sandwich. Show it a photo of one you liked and it\'s perfect every time.',
                keyPoints: [
                  'Be explicit: role, goal, rules, edge cases',
                  'Few-shot examples are the strongest steering tool',
                  'Modern models follow instructions literally — precision beats emphasis',
                  'Dial back "CRITICAL/MUST" language; it over-triggers',
                ],
              },
            },
            {
              narrative:
                'A merchant complains: "The mind\'s answers are beautiful prose, but my ledger-machine needs exact JSON!" Ariadne smiles and stamps the request with a schema-seal.',
              concept: {
                tag: 'structured-outputs',
                title: 'Structured outputs',
                explanation:
                  'When code must parse the response, don\'t beg for JSON in prose — constrain it. Structured outputs (output_config.format with a JSON schema) guarantee the response is valid JSON matching your schema. For tool parameters, strict: true on a tool definition guarantees the arguments validate against the schema exactly. SDK helpers (like messages.parse with Pydantic/Zod) validate automatically.',
                eli10:
                  'Instead of asking "please write neatly inside the boxes, pretty please," you hand over a form with actual boxes — the pen physically can\'t write outside them. Your ledger-machine always gets exactly the shape it expects.',
                keyPoints: [
                  'output_config.format + JSON schema = guaranteed valid JSON',
                  'strict: true on tools = guaranteed valid tool arguments',
                  'Use SDK parse helpers (Pydantic/Zod) for automatic validation',
                  '"Please respond in JSON" in prose is hope, not a guarantee',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d2c1q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Your extraction pipeline crashes whenever Claude wraps its JSON in "Here is the extracted data:" prose. The robust fix?',
              options: [
                'Regex-strip any text around the JSON and hope',
                'Use structured outputs (output_config.format with a JSON schema) so the response is guaranteed valid JSON',
                'Add "IMPORTANT!!!" to the prompt three times',
                'Lower the effort so it writes less',
              ],
              correctIndex: 1,
              conceptTag: 'structured-outputs',
              explanation:
                'Schema-constrained output removes the failure mode entirely instead of patching around it. Prompt emphasis and regex are fragile.',
              eli10:
                'Give the genie a form with boxes instead of yelling "NEATLY!" louder each time.',
            },
            {
              id: 'ca-d2c1q2',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Order these prompt-improvement steps from the FIRST thing to try to the LAST, when outputs are inconsistent.',
              items: [
                'Make the instructions explicit and unambiguous',
                'Add few-shot examples of ideal outputs',
                'Constrain the format with structured outputs',
                'Consider a more capable model tier',
              ],
              conceptTag: 'prompting',
              explanation:
                'Cheapest lever first: clarity, then examples, then hard format constraints — and only then pay for more model. Most "model problems" are prompt problems.',
              eli10:
                'First say it clearly, then show a picture, then hand over the form with boxes — and only if all that fails, call in a smarter genie.',
            },
            {
              id: 'ca-d2c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A prompt written for an older model is stuffed with "CRITICAL: You MUST ALWAYS use the search tool!!". On a modern Claude model, what tends to happen?',
              options: [
                'Nothing — emphasis is always harmless',
                'The model over-triggers: it uses the tool even when it clearly shouldn\'t, because it follows instructions literally',
                'The model refuses to work with capital letters',
                'The model gets smarter under pressure',
              ],
              correctIndex: 1,
              conceptTag: 'prompting',
              explanation:
                'Gotcha: aggressive language was written to overcome old models\' reluctance. Modern models obey it literally, causing overtriggering. The fix is calm precision: "Use the search tool when the answer depends on current information."',
              eli10:
                'If you scream "ALWAYS BRING AN UMBRELLA!!" at a very obedient robot, it brings umbrellas to the beach, the desert, and the shower. Just tell it when umbrellas are actually useful.',
            },
            {
              id: 'ca-d2c1q4',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Which TWO belong in the system prompt rather than in each user message?',
              options: [
                'The assistant\'s persistent role and tone ("You are a formal legal assistant…")',
                'Rules that apply to every response (citation format, forbidden topics)',
                'The user\'s current question',
                'Today\'s ever-changing timestamp, for freshness',
              ],
              correctIndices: [0, 1],
              conceptTag: 'prompting',
              explanation:
                'Stable behavior — role and always-on rules — lives in the system prompt. Questions are user messages, and volatile values like timestamps poison prompt caching (next chapter!) if put in the system prompt.',
              eli10:
                'Pin the permanent house rules to the wall. Don\'t pin today\'s date there — you\'d have to rip the wall down every morning.',
            },
          ],
        },
        {
          id: 'ca-d2c2',
          title: 'The Echoing Halls (Prompt Caching)',
          storyHook:
            'The Atelier\'s bursar is horrified: the same 50-page rulebook is re-read aloud, at full price, ten thousand times a day. Ariadne: "The halls can echo. Let the walls remember what never changes."',
          scenes: [
            {
              narrative:
                'You discover the echoing halls: speak the same opening words twice, and the second time the walls whisper them back instantly for a tenth of the price. But change even one syllable at the start, and the echo dies for everything after it.',
              concept: {
                tag: 'prompt-caching',
                title: 'Prompt caching is a prefix match',
                explanation:
                  'Prompt caching lets repeated request prefixes be served from cache: cache reads cost ~10% of normal input price (writes cost ~1.25x once). The cache key is the EXACT bytes of the prompt up to a cache_control breakpoint, in render order tools → system → messages. Any changed byte invalidates everything after it. So: stable content (system prompt, tools) first, volatile content (the user\'s question) after the last breakpoint.',
                eli10:
                  'The halls memorize your speech word-for-word from the start. Repeat the exact same opening and they echo it for pennies. But if you change even the third word, they shrug and make you pay full price for everything after it. So put the never-changing part first!',
                keyPoints: [
                  'Prefix match on exact bytes; render order tools → system → messages',
                  'Reads ~0.1x price, writes ~1.25x — huge savings on repeated context',
                  'One changed byte invalidates everything after it',
                  'Stable first, volatile last, cache_control at the boundary',
                ],
              },
            },
            {
              narrative:
                'The bursar\'s ledger reveals sabotage: someone stitched the current time into the opening line of every speech. The echo has never once fired. Ariadne names the silent killers.',
              concept: {
                tag: 'cache-invalidators',
                title: 'Silent cache invalidators',
                explanation:
                  'Common bugs that silently kill caching: timestamps or "current date" interpolated into the system prompt, random UUIDs/request IDs early in the prompt, non-deterministic JSON serialization (unsorted keys), per-user IDs in the shared prefix, and changing the tool list or model mid-conversation (tools render first, so any tool change invalidates everything). Verify caching works by checking usage.cache_read_input_tokens — if it stays 0, an invalidator is hiding in your prefix.',
                eli10:
                  'The echo-killers: writing today\'s date at the top of your speech (different every day!), shuffling your cue cards randomly, or swapping your toolbox mid-show. The walls check EVERY word — one difference and no echo. The receipt (cache_read_input_tokens) tells you if the echo ever fired.',
                keyPoints: [
                  'Timestamps/UUIDs in the system prompt = cache never hits',
                  'Changing tools or model invalidates the entire cache',
                  'Serialize deterministically (sorted keys)',
                  'usage.cache_read_input_tokens = 0 means an invalidator is at work',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d2c2q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A support bot sends the same 20K-token knowledge base with every request. What\'s the caching move?',
              options: [
                'Put the knowledge base after the user\'s question so it feels fresh',
                'Put the knowledge base in the stable prefix with a cache_control breakpoint; the user\'s question goes after it',
                'Caching happens automatically with no ordering rules',
                'Shrink the knowledge base to 10 tokens',
              ],
              correctIndex: 1,
              conceptTag: 'prompt-caching',
              explanation:
                'The big stable block belongs in the prefix with a breakpoint at its end; the varying question comes after. Every request then reads 20K tokens at ~10% price.',
              eli10:
                'Recite the never-changing rulebook first so the walls echo it cheap, THEN ask today\'s new question.',
            },
            {
              id: 'ca-d2c2q2',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'Your system prompt starts with "Current time: {now()}. You are a helpful assistant… [30K tokens of instructions]". Cache reads are always zero. Why?',
              options: [
                'Caching requires a paid add-on',
                'The timestamp changes every request, so the prefix never matches — everything after byte one is uncacheable',
                '30K tokens is too large to cache',
                'System prompts can never be cached',
              ],
              correctIndex: 1,
              conceptTag: 'cache-invalidators',
              explanation:
                'Gotcha: one volatile value at the top poisons the whole prefix. Move dynamic context into the user turn (after the cached prefix) — or drop it if it isn\'t load-bearing.',
              eli10:
                'You wrote today\'s date as the first word of your speech, so to the walls every day is a brand-new speech. Say the date at the END instead.',
            },
            {
              id: 'ca-d2c2q3',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match each observation to its diagnosis.',
              pairs: [
                { left: 'cache_read_input_tokens is always 0', right: 'A silent invalidator is in the prefix' },
                { left: 'Cache dies whenever a feature flag flips a tool on/off', right: 'Tools render first — tool changes invalidate everything' },
                { left: 'First request slightly pricier, rest are ~90% cheaper', right: 'Caching working as intended (write then reads)' },
                { left: 'Cache works per-user but never across users', right: 'A per-user ID is baked into the shared prefix' },
              ],
              conceptTag: 'cache-invalidators',
              explanation:
                'Each symptom maps to a prefix-stability issue. The healthy pattern is exactly one modest write followed by many cheap reads.',
              eli10:
                'No echo ever = something changes every time. Echo dies when you swap toolboxes = toolbox is part of the speech. Slightly pricey once then cheap = perfect. Echo only works for one person = you put their name in the shared opening.',
            },
            {
              id: 'ca-d2c2q4',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Order these request parts from FIRST to LAST for cache-friendly rendering.',
              items: [
                'Tool definitions (most stable)',
                'System prompt (stable instructions + knowledge)',
                'Conversation history (grows each turn)',
                'The newest user question (changes every request)',
              ],
              conceptTag: 'prompt-caching',
              explanation:
                'This mirrors the API\'s render order and the stability gradient: most stable first, most volatile last, so the reusable prefix is as long as possible.',
              eli10:
                'Stack the never-changing stuff at the front of your speech and save the brand-new question for the very end.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'ca-d2b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Cache Phantom haunts an app: system prompt has a UUID "for tracing", the tool list is rebuilt per-request in random order, and JSON output is requested via "please please respond in JSON". Which exorcism banishes it completely?',
          options: [
            'Bigger model, higher effort',
            'Remove the UUID from the prefix, serialize the tool list deterministically, and enforce JSON via output_config.format',
            'Add cache_control markers everywhere and change nothing else',
            'Retry each request three times',
          ],
          correctIndex: 1,
          conceptTag: 'cache-invalidators',
          explanation:
            'Markers can\'t save an unstable prefix. Kill the volatile bytes, make serialization deterministic, and replace JSON-begging with a schema guarantee.',
          eli10:
            'Stop repainting the front of your speech every time, keep your cue cards in the same order, and hand over the form with boxes instead of begging for neatness.',
        },
        {
          id: 'ca-d2b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Phantom whispers caching "wisdom". Which TWO claims are LIES?',
          options: [
            '"Caching means Claude remembers your conversation server-side"',
            '"Cache reads cost about 10% of the normal input price"',
            '"Adding one tool mid-conversation is harmless to the cache"',
            '"A changed byte invalidates everything after it"',
          ],
          correctIndices: [0, 2],
          conceptTag: 'prompt-caching',
          explanation:
            'Gotcha: caching is a billing/latency optimization on identical prefix bytes — the API stays stateless, and you still resend everything. And since tools render first, adding one invalidates the entire cache. The other two claims are true.',
          eli10:
            'The echo isn\'t memory — the amnesiac gatekeeper still needs the whole story; the walls just charge less for the parts they\'ve heard word-for-word. And swapping your toolbox counts as changing the speech.',
        },
        {
          id: 'ca-d2b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'A data-extraction API must return machine-parseable results with fields "name" (string) and "amount" (number) — no exceptions, ever. The Phantom-proof design?',
          options: [
            'A very stern system prompt about JSON',
            'Structured outputs with a JSON schema requiring exactly those fields, and validation via the SDK parse helper',
            'Post-process with regex until it looks like JSON',
            'Ask twice and compare answers',
          ],
          correctIndex: 1,
          conceptTag: 'structured-outputs',
          explanation:
            'Schema-constrained generation plus SDK-side validation is the only option that guarantees the contract rather than probabilistically encouraging it.',
          eli10:
            'The form has two boxes, the pen can\'t leave them, and a checker confirms the boxes are filled. No sternness required.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 3 · TOOLS & AGENTS
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'ca-d3',
      title: 'Tools & Agents',
      examWeight: 'Domain 3 · The Frontier',
      storyIntro:
        'A mind that can only talk is a scholar in a locked tower. Ariadne unlocks the final wing: "Give the minds hands — then learn when to let them work alone, and when to hold the leash."',
      bossName: 'The Runaway Loop',
      bossIntro:
        'An agent that was given tools, no exit condition, and no supervision. It has been booking and cancelling the same meeting for three days. End its misery with a well-built loop.',
      chapters: [
        {
          id: 'ca-d3c1',
          title: 'Hands for the Mind (Tool Use)',
          storyHook:
            'You forge the first mechanical hand and describe to the mind exactly what it does and when to reach for it. The description, Ariadne insists, matters more than the hand.',
          scenes: [
            {
              narrative:
                'The mind studies your tool: its name, its description, and the precise shape of arguments it accepts. When a question needs the tool, the mind stops talking and holds out its hand.',
              concept: {
                tag: 'tool-use',
                title: 'The tool-use loop',
                explanation:
                  'You define tools with a name, a description (Claude decides WHEN to use a tool from this — be prescriptive!), and a JSON input_schema. When Claude wants a tool, the response has stop_reason "tool_use" with a tool_use block (id, name, input). Your code executes the tool and replies with a tool_result block carrying the SAME tool_use_id, then calls the API again. Loop until stop_reason is end_turn. Claude may request multiple tools in parallel — return ALL results in a single user message.',
                eli10:
                  'You give the genie labeled gadgets with instruction cards. Mid-answer it says "I need the calculator: 5+3, ticket #42." You press the buttons, hand back "8, for ticket #42," and it continues. Sometimes it asks for three gadgets at once — return all three answers together in one note.',
                keyPoints: [
                  'Tool = name + description + JSON input_schema',
                  'Descriptions drive WHEN Claude calls a tool — say when, not just what',
                  'tool_result must echo the matching tool_use_id',
                  'Parallel calls: return all results in ONE user message',
                ],
              },
            },
            {
              narrative:
                'Ariadne reveals a second workshop behind the wall: some hands are operated by the Atelier itself — searching the world\'s libraries, running code in a sealed room — no puppeteering required from you.',
              concept: {
                tag: 'server-tools',
                title: 'Server-side tools & failure handling',
                explanation:
                  'Some tools run on Anthropic\'s infrastructure — declare them and Claude handles execution: web search (current information with citations), web fetch (read a URL), and code execution (a sandboxed container with Python). Nothing runs client-side for these. For your OWN tools, when execution fails, return a tool_result with is_error: true and an informative message — Claude will adapt or try another approach rather than getting a silent lie.',
                eli10:
                  'Some gadgets are built into the workshop — the genie can search the library or run math in a sealed lab all by itself. And when YOUR gadget breaks, tell the genie "it broke because X" instead of pretending — it\'ll cleverly find another way.',
                keyPoints: [
                  'Web search / web fetch / code execution run server-side',
                  'Declare them in tools; no client execution loop needed',
                  'Tool failures: is_error: true + informative message',
                  'Claude adapts to honest errors; silent failures poison the loop',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d3c1q1',
              type: 'ordering',
              difficulty: 'medium',
              prompt: 'Put one complete tool-use round trip in order.',
              items: [
                'Claude responds with stop_reason "tool_use" and a tool_use block',
                'Your code executes the tool with the provided input',
                'You send a tool_result with the matching tool_use_id',
                'Claude continues and returns the final answer (end_turn)',
              ],
              conceptTag: 'tool-use',
              explanation:
                'Request → tool_use → execute → tool_result (matching id) → continue. The id pairing is what ties results to requests when several tools run at once.',
              eli10:
                'Genie asks for the gadget with a ticket number, you work the gadget, hand back the answer with the same ticket, genie finishes the story.',
            },
            {
              id: 'ca-d3c1q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Claude requests three tool calls in one response. Your code sends three separate user messages, one result each. What silently goes wrong?',
              options: [
                'Nothing — separate messages are the documented pattern',
                'Splitting results across messages trains Claude to stop making parallel calls — all results belong in ONE user message',
                'The API rejects parallel tool calls entirely',
                'Only the first result is ever read',
              ],
              correctIndex: 1,
              conceptTag: 'tool-use',
              explanation:
                'Gotcha: it "works," but the conversation shape teaches Claude that parallelism isn\'t safe, so it degrades to slow serial calls. Bundle all tool_results into a single user message.',
              eli10:
                'The genie asked for three gadgets at once to save time. If you always hand answers back one-at-a-time, it learns to stop asking for three — and everything gets slower forever.',
            },
            {
              id: 'ca-d3c1q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Your weather tool throws an exception. What should go back to Claude?',
              options: [
                'Nothing — skip the tool_result',
                'A tool_result with is_error: true and a message like "Location not found: try city, country format"',
                'A fake success with made-up weather',
                'The entire Python stack trace as the final answer to the user',
              ],
              correctIndex: 1,
              conceptTag: 'server-tools',
              explanation:
                'An honest, informative error lets Claude recover — rephrase, retry differently, or tell the user. Missing results break the loop; fake data is worse.',
              eli10:
                'Tell the genie "the gadget jammed because the city name was weird" — it\'ll ask the user to spell it differently. Lying that it worked gets someone a sunny forecast in a hurricane.',
            },
            {
              id: 'ca-d3c1q4',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match the need to the right server-side tool.',
              pairs: [
                { left: 'Answer questions about this week\'s news', right: 'Web search' },
                { left: 'Summarize one specific documentation page', right: 'Web fetch' },
                { left: 'Analyze an uploaded CSV and plot a chart', right: 'Code execution' },
                { left: 'Query your company\'s internal database', right: 'Your own custom tool' },
              ],
              conceptTag: 'server-tools',
              explanation:
                'Anthropic hosts search, fetch, and a code sandbox. Anything touching YOUR private systems is necessarily your own tool, executed by your code.',
              eli10:
                'The workshop has its own library card, page-reader, and math lab. But only YOU hold the key to your company\'s filing cabinet.',
            },
          ],
        },
        {
          id: 'ca-d3c2',
          title: 'The Autonomous Workshop (Agents)',
          storyHook:
            'A merchant begs: "Build me a mind that works alone all night!" Ariadne raises a hand: "First ask whether the night\'s work needs an agent at all — most tasks are a single stroke of the loom."',
          scenes: [
            {
              narrative:
                'Ariadne draws three circles: a single request ("summarize this"), a workflow (your code calls the mind at fixed steps), and an agent (the MIND decides which tools to use and when to stop). Each circle costs more than the last.',
              concept: {
                tag: 'agent-tiers',
                title: 'Single call → workflow → agent',
                explanation:
                  'Start simple. A single API call handles classification, extraction, summarization. A workflow is code-orchestrated: your program decides the steps and calls Claude at each. An agent is model-driven: Claude decides which tools to call, in what order, until done. Only build an agent when the task is genuinely open-ended (multi-step, hard to specify in advance), the value justifies the cost, and errors can be caught. SDK "tool runners" automate the agent loop so you only write the tool functions; Managed Agents go further — Anthropic runs the loop AND hosts a sandboxed workspace.',
                eli10:
                  'Three sizes of help: ask a friend one question (single call); follow YOUR recipe where a friend does step 3 and step 7 (workflow); or hand the friend the whole kitchen and say "figure out dinner" (agent). Only hand over the kitchen when the job truly needs it — kitchens are expensive.',
                keyPoints: [
                  'Default to the simplest tier that works',
                  'Workflow = your code owns the steps; agent = the model owns them',
                  'Agents need: complexity + value + recoverable errors',
                  'Tool runner = SDK runs the loop; Managed Agents = Anthropic hosts loop + sandbox',
                ],
              },
            },
            {
              narrative:
                'The final lesson is carved above the workshop door: an autonomous hand must never reach for the irreversible without a human nod.',
              concept: {
                tag: 'agent-safety',
                title: 'Guardrails for agents',
                explanation:
                  'Agents execute tools automatically — so design the tool surface for safety. Gate hard-to-reverse actions (sending emails, deleting data, payments) behind human approval or confirmation. Validate tool inputs; treat model-supplied paths and commands as untrusted (sandbox bash, confine file paths). Cap the loop with iteration limits so a confused agent can\'t spin forever, and log every tool call for auditability.',
                eli10:
                  'House rules for the robot helper: it must ask before anything it can\'t undo (sending letters, throwing things away), it can only play in the sandbox, there\'s a timer so it can\'t run in circles all night, and everything it does goes in the diary.',
                keyPoints: [
                  'Human approval for irreversible actions',
                  'Validate/sandbox all tool inputs — model output is untrusted',
                  'Iteration limits prevent infinite loops',
                  'Log every tool call',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'ca-d3c2q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each task to the right tier.',
              pairs: [
                { left: 'Classify one email as spam/not-spam', right: 'Single API call' },
                { left: 'Fixed pipeline: extract → validate → summarize', right: 'Workflow (code-orchestrated)' },
                { left: '"Investigate this bug and open a fix PR"', right: 'Agent (model-driven tools)' },
                { left: 'Hosted agent with a managed sandbox & sessions', right: 'Managed Agents' },
              ],
              conceptTag: 'agent-tiers',
              explanation:
                'The tiers escalate with open-endedness: known single step, known multi-step, unknown steps, and finally unknown steps on managed infrastructure.',
              eli10:
                'One question; your recipe with helper steps; "figure it out with the toolbox"; and "figure it out in the workshop we rent you."',
            },
            {
              id: 'ca-d3c2q2',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'A team builds a full autonomous agent to add two numbers from a form "because agents are the future". What\'s the architectural verdict?',
              options: [
                'Correct — agents should handle everything',
                'Massive overkill: a deterministic task with known steps needs at most a single call — agents add cost, latency, and failure modes for nothing',
                'It needs MORE agents supervising each other',
                'It should use Managed Agents for the addition',
              ],
              correctIndex: 1,
              conceptTag: 'agent-tiers',
              explanation:
                'Gotcha: "agentic" is a cost, not a virtue. The complexity/value/error-cost test fails on all three counts here — use the simplest tier that meets the need.',
              eli10:
                'You don\'t hand someone the whole kitchen to butter one slice of toast. Ask for buttered toast.',
            },
            {
              id: 'ca-d3c2q3',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Your agent can call send_email and delete_record. Which TWO guardrails are essential?',
              options: [
                'Require human confirmation before those tools execute',
                'Cap loop iterations and log every tool call',
                'Give the agent admin credentials to move faster',
                'Remove tool descriptions to save tokens',
              ],
              correctIndices: [0, 1],
              conceptTag: 'agent-safety',
              explanation:
                'Irreversible actions get human gates; loops get limits and logs. Broad credentials widen the blast radius, and descriptions are how Claude chooses correctly — never strip them.',
              eli10:
                'The robot asks before sending letters or shredding papers, has a timer, and keeps a diary. You do NOT give it the master key to go faster.',
            },
            {
              id: 'ca-d3c2q4',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'You want a custom-tool agent without hand-writing the request/execute/loop plumbing, running on your own servers. What fits?',
              options: [
                'The SDK tool runner — you define tool functions; it drives the loop',
                'Managed Agents — required for any tool use',
                'Raw HTTP with no SDK',
                'The Batch API',
              ],
              correctIndex: 0,
              conceptTag: 'agent-tiers',
              explanation:
                'The tool runner is the SDK helper for exactly this: it calls the API, executes your tools, and loops until done — while you keep hosting everything. Managed Agents is for when you want Anthropic to run the loop and the sandbox.',
              eli10:
                'It\'s the wind-up mechanism that turns the ask-gadget-answer crank for you — in your own workshop, with your own gadgets.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'ca-d3b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Runaway Loop books and cancels the same meeting endlessly: no iteration cap, no human gate on calendar writes, and failures return empty strings instead of errors. Which repair ends the madness?',
          options: [
            'A sterner system prompt telling it to behave',
            'Iteration limits, human confirmation on calendar-writing tools, and honest is_error tool results',
            'A bigger model that loops more intelligently',
            'Deleting the calendar',
          ],
          correctIndex: 1,
          conceptTag: 'agent-safety',
          explanation:
            'All three structural guardrails were missing. Caps bound the loop, gates protect irreversible actions, and honest errors let the model adapt instead of thrashing on silent failures.',
          eli10:
            'Give the robot a timer, make it ask before touching the calendar, and when a gadget jams, tell it so — instead of handing it a blank page and letting it guess forever.',
        },
        {
          id: 'ca-d3b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Loop gasps out tool-use "facts" as it winds down. Which TWO are TRUE?',
          options: [
            'A tool\'s description is what Claude uses to decide when to call it',
            'tool_result blocks don\'t need to reference the tool_use id',
            'Web search and code execution can run entirely on Anthropic\'s infrastructure',
            'The safest agent design gives every tool maximal permissions up front',
          ],
          correctIndices: [0, 2],
          conceptTag: 'tool-use',
          explanation:
            'Gotcha: results MUST carry the matching tool_use_id (that\'s how parallel calls pair up), and least privilege — not maximal permissions — is the safety baseline. Descriptions driving tool choice and server-side tools are true.',
          eli10:
            'The instruction card really is how the genie picks gadgets, and the workshop really does have its own library and math lab. But answers always need their ticket numbers, and nobody gives the robot every key "just in case."',
        },
        {
          id: 'ca-d3b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'Final trial: a nightly agent must read tickets from your private database, research fixes on the current web, run repro scripts safely, and file reports — with Anthropic hosting the loop and the execution sandbox. Which architecture matches?',
          options: [
            'A single API call with a very long prompt',
            'Managed Agents: custom tool for the private database, server-side web search, code execution in the managed sandbox',
            'A cron job of Batch API calls with no tools',
            'Haiku with max effort and no tools',
          ],
          correctIndex: 1,
          conceptTag: 'agent-tiers',
          explanation:
            'The requirements map cleanly: hosted loop + sandbox = Managed Agents; private data = your custom tool; current information = server-side web search; safe script execution = the managed container.',
          eli10:
            'Rent the whole night-shift workshop: it runs the robot, provides the library card and the sealed lab, and your database key stays on a gadget only you control.',
        },
      ],
    },
  ],
};

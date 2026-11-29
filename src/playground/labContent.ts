export interface LabStep {
  id: string
  label: string
  title: string
  kind:
    | 'Input'
    | 'Reasoning'
    | 'Tool call'
    | 'Evidence'
    | 'Decision'
    | 'Outcome'
  summary: string
  detail: string
  payload: Array<{ label: string; value: string }>
  accent: string
  icon: string
}

export interface LabScenario {
  id: string
  name: string
  category: string
  summary: string
  problem: string
  outcome: string
  outcomeMetric: string
  sourceNote: string
  sources: Array<{ label: string; url: string }>
  steps: LabStep[]
}

export const labScenarios: LabScenario[] = [
  {
    id: 'incident',
    name: 'Self-healing operations',
    category: 'Agentic remediation',
    summary:
      'From an operational error to an investigated, documented, guarded remediation.',
    problem:
      'Repeated SAP errors arrive without enough context for an operator to know whether they are related or what to do next.',
    outcome:
      'An evidence-backed remediation plan and ITSM ticket support an automated, policy-controlled resolution.',
    outcomeMetric: 'Error → evidence → guarded action',
    sourceNote:
      'Based on the agentic remediation system I led with Microsoft Agent Framework and OpenAI. Representative walkthrough: exact production thresholds, payloads, and actions are intentionally generalized.',
    sources: [
      {
        label: 'Experience evidence on LinkedIn',
        url: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
      },
    ],
    steps: [
      {
        id: 'signal',
        label: '01 / THE SIGNAL',
        title: 'The system receives an error, not just an alert.',
        kind: 'Input',
        summary:
          'Repeated SAP errors arrive with timestamps and a service identifier.',
        detail:
          'The first job is to preserve useful context: what failed, when it failed, where it happened, and whether the same pattern is recurring. The agent should not jump straight to “restart the service.”',
        payload: [
          { label: 'Service', value: 'ERP / order-processing' },
          { label: 'Signal', value: 'SAP_ERROR / repeated' },
          {
            label: 'Context',
            value: 'Timestamp + service ID + recent history',
          },
        ],
        accent: '#f28b82',
        icon: 'terminal',
      },
      {
        id: 'plan',
        label: '02 / THE PLAN',
        title: 'The agent turns an incident into an investigation.',
        kind: 'Reasoning',
        summary:
          'The planner creates steps instead of making a blind recommendation.',
        detail:
          'It separates evidence gathering from action: correlate recent logs, check known error patterns, identify the failing dependency, and only then decide whether remediation is justified. This is the difference between an agent and a generic chatbot response.',
        payload: [
          { label: 'Step 1', value: 'Correlate related failures' },
          { label: 'Step 2', value: 'Retrieve known fixes' },
          { label: 'Step 3', value: 'Evaluate a safe action' },
        ],
        accent: '#bd8cff',
        icon: 'sparkles',
      },
      {
        id: 'tools',
        label: '03 / TOOL CALLS',
        title: 'Specialized tools inspect the actual systems.',
        kind: 'Tool call',
        summary:
          'The agent queries logs, service metadata, and ITSM context through controlled interfaces.',
        detail:
          'Each tool has a narrow responsibility. One retrieves the error history, another checks dependencies, and another looks for existing incidents or approved remediation paths. The model never gets unrestricted production access.',
        payload: [
          { label: 'logs.query', value: 'recent related failures' },
          { label: 'service.inspect', value: 'dependencies + health' },
          { label: 'itsm.search', value: 'existing ticket / known fix' },
        ],
        accent: '#8ab4f8',
        icon: 'grid',
      },
      {
        id: 'evidence',
        label: '04 / EVIDENCE',
        title: 'A plausible cause becomes an evidence-backed hypothesis.',
        kind: 'Evidence',
        summary:
          'The agent connects repeated errors to a dependency failure rather than a random application issue.',
        detail:
          'The retrieved history shows the same error signature across related requests. A known remediation path exists, but the agent still needs to check whether it is safe and relevant for this incident.',
        payload: [
          { label: 'Pattern', value: 'Same signature across requests' },
          { label: 'Likely cause', value: 'Upstream dependency failure' },
          { label: 'Confidence', value: 'Supported by logs + known fix' },
        ],
        accent: '#7bc994',
        icon: 'search',
      },
      {
        id: 'decision',
        label: '05 / DECISION',
        title: 'The proposed action gets a safety check.',
        kind: 'Decision',
        summary:
          'The system chooses a guarded remediation path or escalates for review.',
        detail:
          'The agent prepares the incident summary, supporting evidence, and recommended action. Policy checks and the execution tool determine whether the proposed remediation can run automatically. If the action is outside its allowed scope, the system escalates instead of attempting it.',
        payload: [
          { label: 'Ticket', value: 'Summary + evidence + owner' },
          { label: 'Action', value: 'Approved remediation path' },
          { label: 'Guardrail', value: 'Policy checks + escalation path' },
        ],
        accent: '#f2c675',
        icon: 'check',
      },
      {
        id: 'outcome',
        label: '06 / OUTCOME',
        title: 'Operations become a learning loop, not a one-off fix.',
        kind: 'Outcome',
        summary:
          'The incident is documented, the approved action runs, and the result is observable.',
        detail:
          'The useful output is not just a restart. It is a traceable record of the error, the evidence, the chosen action, and what happened afterward. Future incidents can use that history to improve the next investigation.',
        payload: [
          { label: 'ITSM', value: 'Documented incident + resolution' },
          { label: 'Execution', value: 'Guarded remediation workflow' },
          { label: 'Follow-up', value: 'Health check + audit trail' },
        ],
        accent: '#7bc994',
        icon: 'reset',
      },
    ],
  },
  {
    id: 'quality',
    name: 'Talk to your data quality',
    category: 'Natural-language analysis',
    summary:
      'From a plain-English question to a safe query and an actionable quality report.',
    problem:
      'A data engineer knows the business question but does not want to manually inspect every table, threshold, and failed check.',
    outcome:
      'Relevant quality checks are identified, translated into a controlled BigQuery workflow, and summarized with thresholds that deserve attention.',
    outcomeMetric: 'Question → SQL → explanation',
    sourceNote:
      'Based on the data-quality assistant I built with Google Agent Development Kit and Gemini. Example question and results are illustrative, not a live BigQuery connection.',
    sources: [
      {
        label: 'Experience evidence on LinkedIn',
        url: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
      },
    ],
    steps: [
      {
        id: 'question',
        label: '01 / THE QUESTION',
        title: 'A data engineer asks in plain language.',
        kind: 'Input',
        summary: '“Which data-quality thresholds need attention today?”',
        detail:
          'The question has a business intent, not a SQL statement. The assistant must determine what data quality means in this context, which datasets are relevant, and what counts as an issue worth escalating.',
        payload: [
          { label: 'Intent', value: 'Find quality issues' },
          { label: 'Scope', value: 'Current checks + thresholds' },
          { label: 'Output', value: 'Prioritized explanation' },
        ],
        accent: '#f28b82',
        icon: 'terminal',
      },
      {
        id: 'plan',
        label: '02 / THE PLAN',
        title: 'The assistant maps intent to data work.',
        kind: 'Reasoning',
        summary:
          'The planner chooses metadata discovery, safe querying, and explanation steps.',
        detail:
          'Rather than inventing table names or metrics, the assistant first identifies available datasets and quality rules. It then decides which controlled query can answer the question without unnecessary data access.',
        payload: [
          { label: 'Discover', value: 'Datasets + quality rules' },
          { label: 'Compare', value: 'Current values vs thresholds' },
          { label: 'Explain', value: 'Prioritized findings' },
        ],
        accent: '#bd8cff',
        icon: 'sparkles',
      },
      {
        id: 'tools',
        label: '03 / TOOL CALLS',
        title: 'Metadata and query tools gather the evidence.',
        kind: 'Tool call',
        summary:
          'Controlled tools inspect schema and run parameterized BigQuery queries.',
        detail:
          'The tool layer restricts what can be queried and how. This is where natural language becomes a safe data operation rather than an unrestricted SQL prompt.',
        payload: [
          { label: 'schema.inspect', value: 'Tables + quality checks' },
          { label: 'bigquery.run', value: 'Parameterized quality query' },
          { label: 'thresholds.compare', value: 'Actual vs expected values' },
        ],
        accent: '#8ab4f8',
        icon: 'grid',
      },
      {
        id: 'evidence',
        label: '04 / EVIDENCE',
        title: 'The answer comes from real checks, not a generic suggestion.',
        kind: 'Evidence',
        summary:
          'Specific failed or borderline quality checks are identified and ranked.',
        detail:
          'The assistant now has evidence: which thresholds failed, which metrics are drifting, and which datasets are affected. Those results drive the response instead of a plausible-sounding guess.',
        payload: [
          { label: 'Failed checks', value: 'Null rate above threshold' },
          { label: 'Borderline', value: 'Freshness drifting' },
          { label: 'Priority', value: 'Business impact + severity' },
        ],
        accent: '#7bc994',
        icon: 'search',
      },
      {
        id: 'decision',
        label: '05 / DECISION',
        title: 'Findings become a useful next action.',
        kind: 'Decision',
        summary:
          'The assistant recommends which thresholds need review and why.',
        detail:
          'A useful response includes the evidence and suggested next step: review a failing rule, investigate a dataset, or adjust a threshold with an owner. It avoids silently changing production rules.',
        payload: [
          { label: 'Review', value: 'Failing threshold + affected table' },
          { label: 'Investigate', value: 'Recent quality trend' },
          { label: 'Owner', value: 'Data engineer confirms change' },
        ],
        accent: '#f2c675',
        icon: 'check',
      },
      {
        id: 'outcome',
        label: '06 / OUTCOME',
        title: 'A technical check becomes a conversation engineers can act on.',
        kind: 'Outcome',
        summary:
          'The engineer receives a concise, evidence-backed quality report.',
        detail:
          'The response explains what needs attention, which evidence supports it, and what the engineer can do next. The assistant has reduced discovery time without hiding the underlying data work.',
        payload: [
          { label: 'Report', value: 'Issues + evidence + priorities' },
          { label: 'Action', value: 'Review or adjust with approval' },
          {
            label: 'Transparency',
            value: 'Query and sources remain inspectable',
          },
        ],
        accent: '#7bc994',
        icon: 'book',
      },
    ],
  },
  {
    id: 'prediction',
    name: 'Predict, then reroute',
    category: 'Predictive maintenance',
    summary:
      'From live telemetry to failure forecasts and better network-routing decisions.',
    problem:
      'Network teams need to know which towers may fail before service degrades, and which routes can reduce disruption when conditions change.',
    outcome:
      'Risk signals are ranked and paired with route-optimization context to support proactive network operations.',
    outcomeMetric: '40% MTTR reduction',
    sourceNote:
      'Based on my predictive maintenance and route-optimization work using Vertex AI, telemetry, and A* search. Example inputs illustrate the documented workflow; outcomes are from my public experience.',
    sources: [
      {
        label: 'Experience evidence on LinkedIn',
        url: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
      },
    ],
    steps: [
      {
        id: 'telemetry',
        label: '01 / TELEMETRY',
        title: 'Live tower telemetry enters the pipeline.',
        kind: 'Input',
        summary:
          'Signal quality, utilization, errors, and recent network behavior are collected over time.',
        detail:
          'The goal is not to react to one bad reading. The pipeline needs temporal patterns that indicate a tower may be approaching failure or degraded service.',
        payload: [
          { label: 'Signals', value: 'Utilization + quality + errors' },
          { label: 'Window', value: 'Recent time-series history' },
          { label: 'Goal', value: 'Anticipate degradation' },
        ],
        accent: '#f28b82',
        icon: 'terminal',
      },
      {
        id: 'features',
        label: '02 / FEATURES',
        title: 'The workflow turns readings into useful features.',
        kind: 'Reasoning',
        summary:
          'Pandas and NumPy transformations expose trends and abnormal behavior.',
        detail:
          'The data is cleaned, aligned, and transformed into features the model can learn from: rolling averages, error rates, traffic changes, and network-specific signals.',
        payload: [
          { label: 'Clean', value: 'Align and normalize readings' },
          { label: 'Features', value: 'Trends + error rates + utilization' },
          { label: 'Target', value: 'Failure or degradation risk' },
        ],
        accent: '#bd8cff',
        icon: 'sparkles',
      },
      {
        id: 'forecast',
        label: '03 / FORECAST',
        title: 'Vertex AI estimates which sites need attention.',
        kind: 'Tool call',
        summary:
          'The predictive pipeline scores failure risk across network zones.',
        detail:
          'The model provides a forecast rather than a simple threshold alarm. That lets the workflow prioritize towers likely to fail before users experience the impact.',
        payload: [
          { label: 'Runtime', value: 'Vertex AI prediction pipeline' },
          { label: 'Output', value: 'Risk-ranked tower forecasts' },
          { label: 'Benefit', value: 'Proactive intervention' },
        ],
        accent: '#8ab4f8',
        icon: 'sparkles',
      },
      {
        id: 'evidence',
        label: '04 / EVIDENCE',
        title: 'Risk is combined with live route constraints.',
        kind: 'Evidence',
        summary:
          'Forecast risk alone is not enough; the network also needs feasible alternative paths.',
        detail:
          'The route engine considers current topology and live tower conditions so recommendations are based on both predicted risk and actual network constraints.',
        payload: [
          { label: 'High risk', value: 'Tower / zone forecast' },
          { label: 'Constraints', value: 'Topology + live telemetry' },
          { label: 'Decision input', value: 'Risk + feasible routes' },
        ],
        accent: '#7bc994',
        icon: 'search',
      },
      {
        id: 'decision',
        label: '05 / ROUTE',
        title: 'A* finds a better path through the network.',
        kind: 'Decision',
        summary:
          'The route optimizer evaluates alternatives using current conditions and forecast risk.',
        detail:
          'A* search scores candidate paths and selects routes that improve reliability while accounting for degraded towers. This turns a prediction into an operational decision.',
        payload: [
          { label: 'Algorithm', value: 'A* route optimization' },
          { label: 'Objective', value: 'Reliability + lower latency' },
          { label: 'Outcome', value: 'Ranked alternative routes' },
        ],
        accent: '#f2c675',
        icon: 'reset',
      },
      {
        id: 'outcome',
        label: '06 / OUTCOME',
        title: 'Prediction becomes measurable operational impact.',
        kind: 'Outcome',
        summary:
          'The workflow reduced network incident MTTR by 40% in high-volume zones.',
        detail:
          'The value comes from connecting forecasting to action: anticipating failure, choosing better paths, and reducing the time needed to restore normal service.',
        payload: [
          { label: 'Impact', value: '40% reduction in MTTR' },
          { label: 'Routing', value: '35% lower rerouting latency' },
          { label: 'System', value: 'Prediction + live optimization' },
        ],
        accent: '#7bc994',
        icon: 'check',
      },
    ],
  },
  {
    id: 'email',
    name: 'Ask your inbox',
    category: 'EmailChat case study',
    summary:
      'From a natural-language question to semantic email retrieval and a grounded response.',
    problem:
      'Useful information is buried inside emails, but searching by keyword often misses the meaning of a question.',
    outcome:
      'Relevant email knowledge is retrieved semantically and used to answer the user through a conversational interface.',
    outcomeMetric: 'Inbox → embeddings → answer',
    sourceNote:
      'Based on the public EmailChat repository. The project README confirms n8n, pgVector, Titan Embeddings v2, and GPT-OSS 120B; the walkthrough explains that workflow with representative content.',
    sources: [
      {
        label: 'EmailChat repository and technical details',
        url: 'https://github.com/Sabyasachi-Seal/EmailChat',
      },
    ],
    steps: [
      {
        id: 'trigger',
        label: '01 / THE QUESTION',
        title: 'A user asks about a bill or email.',
        kind: 'Input',
        summary:
          'A natural-language WhatsApp question arrives at the n8n workflow.',
        detail:
          'The user does not need to know which keywords appear in the original message. The system must understand the question well enough to find semantically related email content.',
        payload: [
          { label: 'Channel', value: 'WhatsApp / chat' },
          { label: 'Example', value: '“Summarize yesterday’s bill”' },
          { label: 'Challenge', value: 'Meaning over keywords' },
        ],
        accent: '#f28b82',
        icon: 'terminal',
      },
      {
        id: 'embed',
        label: '02 / EMBEDDINGS',
        title: 'The question and email content become searchable vectors.',
        kind: 'Reasoning',
        summary:
          'Titan Embeddings v2 converts text into a semantic representation.',
        detail:
          'Emails are represented as vectors so the system can find related meaning even when the user’s words differ from the original message. That is what makes semantic retrieval different from simple keyword matching.',
        payload: [
          { label: 'Model', value: 'Titan Embeddings v2' },
          { label: 'Stored context', value: 'Email knowledge in pgVector' },
          { label: 'Query', value: 'Question embedding' },
        ],
        accent: '#bd8cff',
        icon: 'sparkles',
      },
      {
        id: 'retrieve',
        label: '03 / RETRIEVAL',
        title: 'pgVector finds the relevant email knowledge.',
        kind: 'Tool call',
        summary:
          'The n8n workflow retrieves semantically similar messages and context.',
        detail:
          'The agent receives evidence from the user’s own email history instead of relying only on the model’s general knowledge. Relevant bills, messages, and labels are selected for the answer.',
        payload: [
          { label: 'Store', value: 'pgVector semantic search' },
          { label: 'Workflow', value: 'n8n orchestration' },
          { label: 'Evidence', value: 'Relevant email snippets' },
        ],
        accent: '#8ab4f8',
        icon: 'search',
      },
      {
        id: 'evidence',
        label: '04 / EVIDENCE',
        title: 'The response is grounded in the retrieved bill.',
        kind: 'Evidence',
        summary:
          'The agent has the actual date, sender, subject, and payment details needed to answer.',
        detail:
          'This is the crucial grounding step: the assistant can explain what the bill means because it has retrieved relevant source content, not because it knows what a typical bill looks like.',
        payload: [
          { label: 'Source', value: 'Relevant payment email' },
          { label: 'Extracted', value: 'Date + sender + order details' },
          { label: 'Next step', value: 'Open original message if needed' },
        ],
        accent: '#7bc994',
        icon: 'book',
      },
      {
        id: 'decision',
        label: '05 / RESPONSE',
        title: 'AWS Bedrock turns evidence into a useful answer.',
        kind: 'Decision',
        summary:
          'The model summarizes the bill and recommends the next action.',
        detail:
          'The response is structured for the channel: a concise summary, the essential payment details, and a direct suggestion for what the user may want to do next.',
        payload: [
          { label: 'Model', value: 'GPT-OSS 120B via Amazon Bedrock' },
          { label: 'Answer', value: 'Summary + payment details' },
          { label: 'Action', value: 'View full email' },
        ],
        accent: '#f2c675',
        icon: 'sparkles',
      },
      {
        id: 'outcome',
        label: '06 / OUTCOME',
        title: 'An inbox becomes something you can talk to.',
        kind: 'Outcome',
        summary: 'The answer returns through the same conversational channel.',
        detail:
          'EmailChat demonstrates a complete retrieval-augmented workflow: a question becomes an embedding, semantic search retrieves evidence, and the model produces a grounded, useful response.',
        payload: [
          { label: 'Delivery', value: 'WhatsApp response' },
          { label: 'Architecture', value: 'n8n + Bedrock + pgVector' },
          { label: 'Benefit', value: 'Answers without keyword hunting' },
        ],
        accent: '#7bc994',
        icon: 'check',
      },
    ],
  },
]

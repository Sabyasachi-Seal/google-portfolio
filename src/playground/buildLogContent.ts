export interface BuildEntry {
  id: string
  title: string
  label: string
  summary: string
  problem: string
  constraint: string
  image?: string
  imageAlt?: string
  architecture: Array<{ name: string; detail: string }>
  decisions: Array<{ title: string; detail: string }>
  outcome: string
  outcomeLabel: string
  stack: string[]
  sourceLabel: string
  sourceUrl: string
  note: string
}

export const buildEntries: BuildEntry[] = [
  {
    id: 'emailchat',
    title: 'EmailChat: an inbox you can talk to',
    label: 'RETRIEVAL / OPEN SOURCE',
    summary: 'Natural-language answers grounded in your own email history.',
    problem:
      'Keyword search misses meaning. A question about a bill should find the relevant email even when the wording differs.',
    constraint:
      'The response must come from retrieved email evidence rather than the model’s general memory.',
    image: '/images/portfolio/emailchat-workflow.jpg',
    imageAlt:
      'EmailChat n8n workflow showing semantic email retrieval and response generation',
    architecture: [
      { name: 'Question', detail: 'Natural-language WhatsApp input' },
      { name: 'Embeddings', detail: 'Titan Embeddings v2' },
      { name: 'pgVector', detail: 'Semantic email retrieval' },
      { name: 'Response', detail: 'GPT-OSS 120B via Bedrock' },
    ],
    decisions: [
      {
        title: 'Retrieve before responding',
        detail:
          'Relevant email knowledge supplies the evidence for the answer instead of relying only on a generic chat response.',
      },
      {
        title: 'Semantic, not just keyword, search',
        detail:
          'Vector representations connect the meaning of the question with the content of the original email.',
      },
      {
        title: 'Keep the workflow inspectable',
        detail:
          'n8n exposes the orchestration so the retrieval and response steps can be understood rather than hidden behind a magic button.',
      },
    ],
    outcome:
      'A complete retrieval-augmented email assistant using n8n, pgVector, Titan embeddings, and GPT-OSS 120B.',
    outcomeLabel: 'Question → evidence → grounded answer',
    stack: ['n8n', 'Amazon Bedrock', 'pgVector', 'Titan Embeddings v2'],
    sourceLabel: 'Repository and technical details',
    sourceUrl: 'https://github.com/Sabyasachi-Seal/EmailChat',
    note: 'Public repository. The diagram explains the documented workflow; it is not a live inbox connection.',
  },
  {
    id: 'network',
    title: 'Predict the failure. Reroute the network.',
    label: 'PREDICTIVE OPERATIONS / TCS',
    summary:
      'Forecast tower failures and turn that prediction into an operational decision.',
    problem:
      'Reacting after a cell tower degrades means users experience the failure before the network team can respond.',
    constraint:
      'A risk forecast is useful only if the network can also identify a feasible alternative path using live conditions.',
    architecture: [
      { name: 'Telemetry', detail: 'Utilization, quality, and error history' },
      { name: 'Vertex AI', detail: 'Failure-risk forecasting' },
      { name: 'A* search', detail: 'Alternative-path optimization' },
      { name: 'Operations', detail: 'Proactive network decisions' },
    ],
    decisions: [
      {
        title: 'Forecast from temporal patterns',
        detail:
          'Cleaned and transformed telemetry feeds a predictive pipeline rather than a simple one-reading alarm.',
      },
      {
        title: 'Combine risk with route constraints',
        detail:
          'The routing engine uses live tower conditions and topology so the recommendation is feasible, not just mathematically short.',
      },
      {
        title: 'Connect prediction to action',
        detail:
          'A* route selection turns the forecast into a concrete operational response.',
      },
    ],
    outcome:
      '40% lower network incident MTTR in high-volume zones and 35% lower average signal-rerouting latency in degraded-tower scenarios.',
    outcomeLabel: 'Measured operational outcomes',
    stack: ['Python', 'Pandas', 'NumPy', 'Vertex AI', 'A* search'],
    sourceLabel: 'Public experience evidence',
    sourceUrl: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
    note: 'Representative architecture based on public experience; no production telemetry is exposed.',
  },
  {
    id: 'infrastructure',
    title: 'Cloud environments without the setup marathon',
    label: 'INFRASTRUCTURE / AUTOMATION',
    summary:
      'Replace manual cloud provisioning with reviewable, repeatable infrastructure.',
    problem:
      'Manually configuring cloud environments is slow, inconsistent, and difficult to reproduce when a new environment is needed.',
    constraint:
      'Provisioning must cover both machine-learning workbenches and application infrastructure while fitting into an automated delivery pipeline.',
    architecture: [
      { name: 'Definition', detail: 'Terraform infrastructure as code' },
      { name: 'Pipeline', detail: 'GitLab CI/CD automation' },
      { name: 'Google Cloud', detail: 'Workbench and Cloud Run resources' },
      { name: 'Repeatability', detail: 'Consistent environments on demand' },
    ],
    decisions: [
      {
        title: 'Make infrastructure reviewable',
        detail:
          'Terraform defines the resources as code so provisioning can be reviewed and repeated instead of reconstructed manually.',
      },
      {
        title: 'Automate the full path',
        detail:
          'GitLab CI/CD connects the infrastructure definition to a repeatable deployment process.',
      },
      {
        title: 'Replace licensed tooling where useful',
        detail:
          'Custom FastAPI microservices deployed on Cloud Run also reduced operational software costs.',
      },
    ],
    outcome:
      'Environment spin-up reduced from manual multi-hour setups to repeatable sub-five-minute deployments; $95K+ in annual operational savings from custom FastAPI services.',
    outcomeLabel: 'Faster delivery, lower operational cost',
    stack: [
      'Terraform',
      'GitLab CI/CD',
      'Cloud Run',
      'FastAPI',
      'Vertex AI Workbench',
    ],
    sourceLabel: 'Public experience evidence',
    sourceUrl: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
    note: 'Publicly documented outcomes. Infrastructure definitions and deployment details are generalized for this case study.',
  },
]

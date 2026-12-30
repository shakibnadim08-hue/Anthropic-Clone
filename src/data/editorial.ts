import type { EditorialDocument } from './types';

export const EDITORIAL_DOCS: Record<string, EditorialDocument> = {
  'opus-sonnet-56': {
    id: 'opus-sonnet-56',
    category: 'Announcements',
    date: 'Dec 21, 2026',
    title: 'Introducing Claude Opus 5.6 and Sonnet 5.6',
    subtitle: 'More intelligent models for coding, analysis, and visual work.',
    image: '/assets/images/menu-opus.png',
    sections: [
      {
        heading: 'Deeper reasoning across complex workflows',
        body: [
          'Claude Opus 5.6 brings new depth to complex software engineering, long-horizon knowledge work, and interactive artifacts. It sustains coherent architectural judgment across large codebases and complex documents while keeping latency predictable.',
          'Claude Sonnet 5.6 delivers higher quality to everyday reports, code reviews, and bug fixes—offering teams a responsive default model with stronger visual comprehension and lower error rates.',
        ],
      },
      {
        heading: 'Safety evaluations and deployment readiness',
        body: [
          'Both models completed pre-deployment alignment audits, external red-teaming, and Responsible Scaling Policy evaluations prior to release. Updated refusal calibration lowers unnecessary false positives on benign technical requests while preserving strict safeguards on high-risk domains.',
        ],
      },
    ],
    specs: [
      { label: 'Opus 5.6 Context', value: '1M tokens' },
      { label: 'Sonnet 5.6 Context', value: '400K tokens' },
      { label: 'Release Date', value: 'December 21, 2026' },
      { label: 'Availability', value: 'Claude AI, API, Console' },
    ],
    actionLabel: 'Open System Card',
  },
  'model-opus-56': {
    id: 'model-opus-56',
    category: 'Models',
    date: 'Dec 21, 2026',
    title: 'Claude Opus 5.6',
    subtitle: 'Our flagship model for complex coding, research synthesis, and interactive artifacts.',
    sections: [
      {
        heading: 'Capabilities',
        body: [
          'Designed for multi-step engineering migrations, dense document synthesis, and visual reasoning tasks that benefit from careful planning and self-verification.',
          'Maintains steady calibration over extended sessions, reducing drift when navigating dozens of source files or analytical tables.',
        ],
      },
    ],
    specs: [
      { label: 'Context Window', value: '1M tokens' },
      { label: 'Max Output', value: '128K tokens' },
      { label: 'Primary Strengths', value: 'Architecture, analysis, artifacts' },
      { label: 'Safety Tier', value: 'RSP Audited' },
    ],
  },
  'model-sonnet-56': {
    id: 'model-sonnet-56',
    category: 'Models',
    date: 'Dec 21, 2026',
    title: 'Claude Sonnet 5.6',
    subtitle: 'Balanced frontier quality for everyday reports, reviews, and rapid bug fixes.',
    sections: [
      {
        heading: 'Built for daily velocity',
        body: [
          'Sonnet 5.6 combines strong instruction following with low response latency, making it ideal for interactive IDE assistants, document drafting, and high-volume analytical pipelines.',
        ],
      },
    ],
    specs: [
      { label: 'Context Window', value: '400K tokens' },
      { label: 'Max Output', value: '64K tokens' },
      { label: 'Primary Strengths', value: 'Reviews, bug fixes, reports' },
      { label: 'Safety Tier', value: 'RSP Audited' },
    ],
  },
  'model-haiku': {
    id: 'model-haiku',
    category: 'Models',
    title: 'Claude Haiku',
    subtitle: 'Fast, lightweight intelligence engineered for instant response times and high-throughput workflows.',
    sections: [
      {
        heading: 'Speed and efficiency',
        body: [
          'Ideal for real-time classification, routing, customer workflows, and latency-sensitive interactive applications where dependability matters at scale.',
        ],
      },
    ],
  },
  'system-card-56': {
    id: 'system-card-56',
    category: 'System Card',
    date: 'Dec 21, 2026',
    title: 'Claude Opus 5.6 & Sonnet 5.6 System Card',
    subtitle: 'Comprehensive pre-deployment safety testing, alignment audits, and capability evaluations.',
    sections: [
      {
        heading: 'Evaluation Scope',
        body: [
          'Covers honesty and sycophancy testing, biological and cyber safeguards evaluations, autonomous replication assessments, and mechanistic interpretability probes run alongside external research partners.',
        ],
      },
      {
        heading: 'Mitigations',
        body: [
          'Includes constitutional refinement passes, tiered classifier defenses, and ongoing post-deployment monitoring to surface unexpected edge cases rapidly.',
        ],
      },
    ],
    specs: [
      { label: 'Document Length', value: '142 pages' },
      { label: 'External Evaluators', value: '6 independent institutes' },
      { label: 'Published', value: 'Dec 21, 2026' },
      { label: 'Format', value: 'Summary PDF & Appendix' },
    ],
  },
  'claude-conjectures': {
    id: 'claude-conjectures',
    category: 'Life sciences',
    date: 'Dec 17, 2026',
    title: 'Introducing Claude Conjectures',
    subtitle: 'An open catalog of promising biology ideas our scientists found with Claude, plus up to $100 million in grants to help researchers explore them.',
    sections: [
      {
        heading: 'Accelerating open scientific discovery',
        body: [
          'Working alongside wet-lab biologists and computational researchers, our science teams used Claude to synthesize cross-disciplinary literature and propose testable hypotheses in protein design, cellular signaling, and rare disease mechanisms.',
          'Every conjecture in the public catalog includes supporting citations, counter-evidence, and suggested validation protocols so independent laboratories can evaluate them openly.',
        ],
      },
    ],
    specs: [
      { label: 'Grant Pool', value: 'Up to $100M' },
      { label: 'Catalog Entries', value: 'Open access' },
      { label: 'Disciplines', value: 'Life sciences & biology' },
      { label: 'Published', value: 'Dec 17, 2026' },
    ],
  },
  'conjectures-catalog': {
    id: 'conjectures-catalog',
    category: 'Life sciences',
    date: 'Dec 17, 2026',
    title: 'Claude Conjectures Open Catalog',
    subtitle: 'Explore peer-reviewable biological hypotheses and grant application criteria.',
    sections: [
      {
        heading: 'How researchers participate',
        body: [
          'Academic and non-profit teams may submit concise experimental replication plans directly against any entry in the catalog. Funded findings are published under open-access licenses regardless of positive or negative outcome.',
        ],
      },
    ],
  },
  'fable-mythos-52': {
    id: 'fable-mythos-52',
    category: 'Announcements',
    date: 'Nov 9, 2026',
    title: 'Introducing Fable 5.2 and Mythos 5.2',
    subtitle: 'Our most capable models for daunting technical work.',
    sections: [
      {
        heading: 'Precision on demanding technical problems',
        body: [
          'Claude Fable 5.2 sets a new bar in coding, quantitative finance, and the physical sciences—built for long-duration reasoning where accuracy and verifiable intermediate steps matter most.',
          'Claude Mythos 5.2 pairs deep analytical fidelity with nuanced synthesis across literature reviews, simulation planning, and structured engineering specifications.',
        ],
      },
    ],
    specs: [
      { label: 'Release Date', value: 'November 9, 2026' },
      { label: 'Focus Areas', value: 'Coding, finance, sciences' },
      { label: 'Reasoning Mode', value: 'Extended verification' },
      { label: 'Safety Tier', value: 'RSP Audited' },
    ],
  },
  'model-fable-52': {
    id: 'model-fable-52',
    category: 'Models',
    date: 'Nov 9, 2026',
    title: 'Claude Fable 5.2',
    subtitle: 'Frontier technical capability for software systems, quantitative finance, and scientific computation.',
    sections: [
      {
        heading: 'Technical Profile',
        body: [
          'Excels at formal debugging, multi-sheet financial reconciliation, and synthesizing experimental results into structured models with explicit uncertainty bounds.',
        ],
      },
    ],
  },
  'model-mythos-52': {
    id: 'model-mythos-52',
    category: 'Models',
    date: 'Nov 9, 2026',
    title: 'Claude Mythos 5.2',
    subtitle: 'Deep long-context reasoning for research synthesis and complex technical writing.',
    sections: [
      {
        heading: 'Technical Profile',
        body: [
          'Built to retain fine-grained detail across extensive archives, cross-referencing assumptions and surfacing contradictions accurately.',
        ],
      },
    ],
  },
  'system-card-52': {
    id: 'system-card-52',
    category: 'System Card',
    date: 'Nov 9, 2026',
    title: 'Claude Fable 5.2 & Mythos 5.2 System Card',
    subtitle: 'Detailed capability thresholds, frontier risk testing, and deployment safeguards.',
    sections: [
      {
        heading: 'Summary of findings',
        body: [
          'Documents pre-release red-teaming outcomes, dual-use evaluations, and ongoing mitigation layers deployed across API and enterprise environments.',
        ],
      },
    ],
  },
  'anthropic-institute': {
    id: 'anthropic-institute',
    category: 'Institute',
    title: 'The Anthropic Institute',
    subtitle: 'Our effort to confront the most significant challenges that powerful AI will pose to our societies.',
    image: '/assets/images/card-institute.png',
    sections: [
      {
        heading: 'Long-term institutional readiness',
        body: [
          'The Anthropic Institute convenes economists, policymakers, constitutional scholars, and technical researchers to study how transformative AI interacts with labor markets, democratic institutions, education, and scientific progress.',
        ],
      },
      {
        heading: 'Public research agenda',
        body: [
          'All major empirical studies and policy proposals produced by the Institute are published openly to inform governments, civil society organizations, and industry peers.',
        ],
      },
    ],
  },
  'claude-constitution': {
    id: 'claude-constitution',
    category: 'Alignment',
    title: 'Claude’s Constitution',
    subtitle: 'A detailed description of our vision for Claude’s values and behavior.',
    image: '/assets/images/card-constitution.png',
    sections: [
      {
        heading: 'Transparent principles',
        body: [
          'Rather than relying on opaque, ad-hoc rules, Constitutional AI trains Claude using a clearly articulated set of principles covering honesty, helpfulness, harmlessness, and respect for human agency.',
        ],
      },
      {
        heading: 'Iterative stewardship',
        body: [
          'We regularly revise the constitution based on empirical evaluations, public feedback, and cross-cultural perspectives so that Claude remains trustworthy across diverse contexts.',
        ],
      },
    ],
  },
  rsp: {
    id: 'rsp',
    category: 'Safeguards',
    title: 'Responsible scaling policy',
    subtitle: 'Our voluntary framework for managing catastrophic risks from advanced AI systems.',
    image: '/assets/images/card-rsp.png',
    sections: [
      {
        heading: 'Capability thresholds and safeguards',
        body: [
          'The Responsible Scaling Policy defines concrete evaluation thresholds paired with mandatory security and containment commitments before models at higher capability levels may be trained or deployed.',
        ],
      },
      {
        heading: 'Independent oversight',
        body: [
          'Compliance audits and frontier risk assessments are reviewed internally and with external evaluators to maintain accountability as model capabilities advance.',
        ],
      },
    ],
  },
  'core-safety': {
    id: 'core-safety',
    category: 'Policy',
    title: 'Core views on AI safety',
    subtitle: 'Why we believe AI safety research is critical, and how we approach it at Anthropic.',
    image: '/assets/images/card-policy.png',
    sections: [
      {
        heading: 'Safety as an empirical science',
        body: [
          'We treat alignment, mechanistic interpretability, and evaluation design as rigorous empirical disciplines—publishing reproducible techniques so safety advances keep pace with capability growth.',
        ],
      },
    ],
  },
  'ai-exponential': {
    id: 'ai-exponential',
    category: 'Policy',
    title: 'Policy on the AI Exponential',
    subtitle: 'Preparing governance frameworks, evaluation standards, and public institutions for rapid capability progress.',
    sections: [
      {
        heading: 'Adapting policy to compounding gains',
        body: [
          'As AI systems improve across coding, cybersecurity, and life sciences, public policy must emphasize empirical transparency, targeted safeguards on high-risk capabilities, and resilient infrastructure.',
        ],
      },
    ],
  },
  'beneficial-deployments': {
    id: 'beneficial-deployments',
    category: 'Commitments',
    title: 'Beneficial Deployments',
    subtitle: 'Prioritizing scientific, educational, and public-interest uses of frontier models.',
    sections: [
      {
        heading: 'High-leverage positive impact',
        body: [
          'We partner with educators, healthcare researchers, non-profits, and civic teams to deploy Claude safely where reliable reasoning delivers measurable public benefit.',
        ],
      },
    ],
  },
  'frontier-safety-roadmap': {
    id: 'frontier-safety-roadmap',
    category: 'Safeguards',
    title: 'Frontier Safety Roadmap',
    subtitle: 'Our multi-year technical milestones across alignment, interpretability, and containment.',
    sections: [
      {
        heading: 'Milestones ahead',
        body: [
          'Tracks concrete targets for automated auditing, scalable oversight, mechanistic safety interventions, and defense-in-depth deployment safeguards.',
        ],
      },
    ],
  },
  'threat-intelligence': {
    id: 'threat-intelligence',
    category: 'Cybersecurity',
    title: 'Threat Intelligence',
    subtitle: 'Identifying, disrupting, and publishing analyses of adversarial misuse and cyber risks.',
    sections: [
      {
        heading: 'Defensive transparency',
        body: [
          'Our Threat Intelligence team collaborates with defenders and open-source maintainers to share indicators, strengthen safeguards, and evaluate real-world cybersecurity exposure.',
        ],
      },
    ],
  },
  'golden-math-library': {
    id: 'golden-math-library',
    category: 'Life sciences',
    date: 'Dec 23, 2026',
    title: 'Tools for building a golden library for all of mathematics',
    subtitle: 'Machine-verified formalization workflows enabling mathematicians to archive and compose proofs collaboratively.',
    image: '/assets/images/menu-math.png',
    sections: [
      {
        heading: 'Structured formal verification',
        body: [
          'Our new open tooling combines proof-assistant synthesis with automated dependency auditing, helping research groups turn dense journal proofs into modular, reusable libraries.',
        ],
      },
    ],
  },
  'dark-matter': {
    id: 'dark-matter',
    category: 'Research',
    date: 'Dec 22, 2026',
    title: 'Will Claude discover dark matter? No, but it can help (a lot)',
    subtitle: 'How physicists are pairing frontier language models with detector simulations and anomaly triage.',
    image: '/assets/images/menu-darkmatter.png',
    sections: [
      {
        heading: 'Assisting experimental physics',
        body: [
          'Rather than replacing physical experiments, Claude accelerates literature synthesis, background-noise hypothesis generation, and analysis code verification across large particle astrophysics collaborations.',
        ],
      },
    ],
  },
  'oss-scanner': {
    id: 'oss-scanner',
    category: 'Cybersecurity',
    date: 'Dec 22, 2026',
    title: 'OSS Scanner: Early results and updates',
    subtitle: 'Automated vulnerability discovery and patch verification for critical open-source software.',
    image: '/assets/images/menu-oss.png',
    sections: [
      {
        heading: 'Strengthening shared infrastructure',
        body: [
          'Early pilot runs across widely deployed open-source libraries surfaced subtle memory-safety and logic defects alongside minimal, maintainer-reviewed patches before public disclosure.',
        ],
      },
    ],
  },
  'ai-changing-research': {
    id: 'ai-changing-research',
    category: 'Research',
    date: 'Dec 21, 2026',
    title: 'How AI is changing AI research',
    subtitle: 'Empirical observations from inside our labs on experiment design, code verification, and research velocity.',
    image: '/assets/images/menu-ai-research.png',
    sections: [
      {
        heading: 'Changing the pace of iteration',
        body: [
          'Researchers increasingly rely on Claude for rapid ablations, interpretability tooling, and reproduction checks—freeing human teams to focus on conceptual breakthroughs and careful safety judgments.',
        ],
      },
    ],
  },
  'research-overview': {
    id: 'research-overview',
    category: 'Research',
    title: 'Research overview',
    subtitle: 'Building reliable, interpretable, and steerable AI systems.',
    sections: [
      {
        heading: 'Core research tracks',
        body: [
          'Our teams investigate alignment, mechanistic interpretability, frontier red-teaming, economics, and applied science—sharing findings openly to advance the field.',
        ],
      },
    ],
  },
  'research-interpretability': {
    id: 'research-interpretability',
    category: 'Interpretability',
    title: 'Interpretability',
    subtitle: 'Understanding how neural networks represent concepts, reason, and make decisions.',
    sections: [
      {
        heading: 'Opening the black box',
        body: [
          'Using sparse feature extraction and circuit analysis, we map internal model activations to human-understandable concepts so safety researchers can detect deception, bias, or fragile shortcuts.',
        ],
      },
    ],
  },
  'research-engineering': {
    id: 'research-engineering',
    category: 'Research',
    title: 'Engineering',
    subtitle: 'Scalable systems infrastructure for safe, reliable frontier training and inference.',
    sections: [
      {
        heading: 'Built for dependability',
        body: [
          'Our systems engineers focus on deterministic evaluation harnesses, low-latency serving, and hardened security boundaries across every layer of deployment.',
        ],
      },
    ],
  },
  'economic-futures': {
    id: 'economic-futures',
    category: 'Programs',
    title: 'Economic Futures',
    subtitle: 'Empirical research and grants studying how AI transforms work, productivity, and opportunity.',
    sections: [
      {
        heading: 'Grounded economic measurement',
        body: [
          'We partner with labor economists and public institutions to publish anonymized usage insights and fund independent policy research on workforce transitions.',
        ],
      },
    ],
  },
  'transparency-hub': {
    id: 'transparency-hub',
    category: 'Transparency',
    title: 'Transparency Hub',
    subtitle: 'System cards, evaluation results, and governance disclosures in one place.',
    sections: [
      {
        heading: 'Open accountability',
        body: [
          'Provides clear access to model release notes, red-team summaries, incident reports, and Responsible Scaling Policy milestones.',
        ],
      },
    ],
  },
  'policy-briefs': {
    id: 'policy-briefs',
    category: 'Policy',
    title: 'Policy Briefs & Legal',
    subtitle: 'Published guidance on AI governance, privacy, terms of service, and usage standards.',
    sections: [
      {
        heading: 'Clear commitments',
        body: [
          'Every policy document is written in plain language so customers, researchers, and regulators understand our operational commitments and boundaries.',
        ],
      },
    ],
  },
  'about-us': {
    id: 'about-us',
    category: 'Company',
    title: 'About Anthropic',
    subtitle: 'A Public Benefit Corporation dedicated to the long-term benefit of humanity.',
    sections: [
      {
        heading: 'Our mission',
        body: [
          'Founded by researchers who wanted to put safety at the center of frontier AI development, Anthropic builds Claude alongside empirical research in alignment, interpretability, and societal impact.',
        ],
      },
    ],
  },
  leadership: {
    id: 'leadership',
    category: 'Company',
    title: 'Leadership',
    subtitle: 'Researchers, engineers, and operators guiding our public benefit mission.',
    sections: [
      {
        heading: 'Stewardship structure',
        body: [
          'Anthropic’s leadership team works closely with the Long-Term Benefit Trust to align commercial execution with long-term safety commitments.',
        ],
      },
    ],
  },
  'public-benefit': {
    id: 'public-benefit',
    category: 'Transparency',
    title: 'Public Benefit Report',
    subtitle: 'Annual accountability across safety milestones, research openness, and societal impact.',
    sections: [
      {
        heading: 'Measuring progress',
        body: [
          'Details our progress against Responsible Scaling Policy milestones, open scientific grants, environmental stewardship, and workforce transparency.',
        ],
      },
    ],
  },
  customers: {
    id: 'customers',
    category: 'Company',
    title: 'Customers',
    subtitle: 'How enterprises, researchers, and startups build reliably with Claude.',
    sections: [
      {
        heading: 'Real-world impact',
        body: [
          'Organizations across software engineering, finance, healthcare, and education rely on Claude for high-trust workflows backed by enterprise security controls.',
        ],
      },
    ],
  },
  'inside-anthropic': {
    id: 'inside-anthropic',
    category: 'Company',
    title: 'Inside Anthropic',
    subtitle: 'Essays, team stories, and notes from our research and product labs.',
    sections: [
      {
        heading: 'How we work',
        body: [
          'Small, interdisciplinary teams collaborate closely across research, product design, policy, and security to ship thoughtfully tested systems.',
        ],
      },
    ],
  },
  careers: {
    id: 'careers',
    category: 'Join us',
    title: 'Careers at Anthropic',
    subtitle: 'Help build reliable, interpretable AI systems for the long-term benefit of humanity.',
    sections: [
      {
        heading: 'Open disciplines',
        body: [
          'We hire across safety research, systems engineering, product design, policy, security, and scientific partnerships in San Francisco, London, New York, and Dublin.',
        ],
      },
    ],
  },
  events: {
    id: 'events',
    category: 'Join us',
    title: 'Events',
    subtitle: 'Research symposia, developer workshops, and policy roundtables.',
    sections: [
      {
        heading: 'Upcoming gatherings',
        body: [
          'Join our technical teams for live briefings on Claude Opus 5.6, safety evaluation workshops, and academic partner forums.',
        ],
      },
    ],
  },
  'claude-corps': {
    id: 'claude-corps',
    category: 'Programs',
    title: 'Claude Corps',
    subtitle: 'Supporting educators, non-profits, and civic technologists applying AI responsibly.',
    sections: [
      {
        heading: 'Civic partnerships',
        body: [
          'Provides model credits, training workshops, and implementation support to public-interest institutions solving community challenges.',
        ],
      },
    ],
  },
  'contact-sales': {
    id: 'contact-sales',
    category: 'Enterprise',
    title: 'Contact Sales',
    subtitle: 'Connect with our enterprise team for deployment architecture, security reviews, and custom capacity.',
    sections: [
      {
        heading: 'Enterprise readiness',
        body: [
          'Includes dedicated support channels, SSO, zero data retention options, and collaborative evaluation onboarding for production workloads.',
        ],
      },
    ],
  },
  'download-app': {
    id: 'download-app',
    category: 'Products',
    title: 'Download Claude',
    subtitle: 'Native desktop and mobile experiences for macOS, Windows, iOS, and Android.',
    sections: [
      {
        heading: 'Work seamlessly everywhere',
        body: [
          'Access Claude Opus 5.6 and Sonnet 5.6 from a fast native shortcut, manage local files in projects, and sync conversations securely across devices.',
        ],
      },
    ],
  },
};

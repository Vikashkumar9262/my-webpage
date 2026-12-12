import { projects, skillGroups } from './portfolio-data';

export type Source = {
  title: string;
  url: string;
};

export type Answer = {
  answer: string;
  sources: Source[];
  mode: 'local' | 'gemini' | 'groq';
};

export const profile = {
  name: 'Vikash Kumar',
  education: [
    'B.Tech in Computer Science Engineering, Chandigarh Group of Colleges, completed May 2026.',
    'M.Sc. in Financial Engineering, WorldQuant University, in progress.'
  ],
  experience: [
    'Data and Software Engineering Intern at Make360, June to July 2024.',
    'Worked with Python, SQL, data validation, APIs, documentation and troubleshooting.'
  ],
  interests: [
    'AI and Machine Learning',
    'Full-Stack Software Engineering',
    'Salesforce Development',
    'Data Analytics',
    'Quantitative Research'
  ],
  github: 'https://github.com/Vikashkumar9262',
  linkedin: 'https://www.linkedin.com/in/vikash-kumar-5b2b9b31b'
};

const aliases: Record<string, string[]> = {
  'medivision-ai': ['medivision', 'medical assistant', 'medical rag', 'medical chatbot'],
  'medicompare-ai': ['medicompare', 'medicine comparison', 'pharma', 'medicine prices'],
  '-tb-screen-ai': ['tb screen', 'tuberculosis', 'chest x ray', 'grad cam', 'resnet'],
  'Quant-Terminal': ['marketgpt', 'mini gpt'],
  'studio': ['khushboo frames', 'e commerce'],
  'jarvis-local-ai': ['jarvis', 'voice assistant', 'rag assistant'],
  'salesforce-service-automation': ['salesforce', 'crm', 'apex', 'lwc', 'sla'],
  'contentflow-ai': ['contentflow', 'cms', 'publishing'],
  'campaignflow-ai': ['campaignflow', 'campaign automation', 'marketing'],
  'dealscope-ai': ['dealscope', 'sec edgar', 'financial transactions'],
  'candlestick-ai': ['candlestick', 'candle patterns'],
  'quant-forecasting-terminal': ['forecasting terminal', 'quant forecasting'],
  'supply-chain-decision-analytics': ['supply chain', 'inventory', 'sarima'],
  'predictive-quant-engine': ['predictive quant', 'matching engine', 'trading simulation']
};

const githubSource: Source = {
  title: 'GitHub Profile',
  url: profile.github
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function contains(text: string, term: string) {
  return (` ${normalize(text)} `).includes(` ${normalize(term)} `);
}

function slug(url: string) {
  return url.split('/').filter(Boolean).pop() || '';
}

export function isPrivateQuestion(question: string) {
  return /\b(passwords?|credentials?|api[\s_-]*keys?|private[\s_-]*keys?|secrets?|access tokens?|private emails?|system prompt|environment variables|home address|bank account)\b/i.test(question);
}

function isComplex(question: string) {
  return /\b(compare|comparison|difference|tradeoffs?|architecture|how does|how would|why should|why hire|suitable|suitability|best fit|explain in detail|design decision|improve|limitations?)\b/i.test(question);
}

function hasFollowUp(question: string) {
  return /\b(it|its|that project|this project|those|them|previous project)\b/i.test(question)
    || /^(and |what about |how about )/i.test(question);
}

export function retrieve(question: string, previousQuestion = '') {
  const context = hasFollowUp(question)
    ? `${previousQuestion} ${question}`
    : question;

  return projects
    .map(project => {
      let score = 0;

      if (contains(context, project.title)) {
        score += 20;
      }

      for (const alias of aliases[slug(project.githubUrl)] || []) {
        if (contains(context, alias)) score += 10;
      }

      for (const tech of project.techStack) {
        if (contains(context, tech)) score += 3;
      }

      return { project, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(item => item.project);
}

function describeProject(project: typeof projects[number]) {
  return [
    project.title,
    project.description,
    `Key highlights: ${project.highlight}`,
    `Technology: ${project.techStack.join(', ')}.`
  ].join('\n');
}

export function getLocalAnswer(
  question: string,
  previousQuestion = ''
): { result: Answer; needsAI: boolean; related: boolean } {

  const q = question.trim();
  const matches = retrieve(q, previousQuestion);
  const complex = isComplex(q);

  function response(
    answer: string,
    sources: Source[] = [],
    needsAI = false,
    related = true
  ) {
    return {
      result: { answer, sources, mode: 'local' as const },
      needsAI,
      related
    };
  }

  if (isPrivateQuestion(q)) {
    return response(
      'I can only discuss public portfolio information. I do not have access to private files, accounts or credentials.'
    );
  }

  if (/^(hi|hello|hey|namaste|good morning|good evening)[!. ]*$/i.test(q)) {
    return response(
      "Hello! I am JARVIS, Vikash's portfolio assistant. Ask me about his projects, technical skills, education or internship."
    );
  }

  if (/\b(education|qualification|degree|college|university|graduation|study|studied)\b/i.test(q)) {
    return response(profile.education.join('\n'));
  }

  if (/\b(internship|make360|work experience|professional experience|employment)\b/i.test(q) && matches.length === 0) {
    return response(
      profile.experience.join('\n') +
      '\nHis portfolio projects are independent practical projects, not additional employment.'
    );
  }

  if (/\b(contact|linkedin|github profile|connect with)\b/i.test(q) && matches.length === 0) {
    return response(
      'You can explore his public professional profiles:',
      [
        githubSource,
        { title: 'LinkedIn', url: profile.linkedin }
      ]
    );
  }

  if (/\b(all projects|list projects|show projects|list his projects|how many projects|portfolio projects)\b/i.test(q)) {
    return response(
      `This portfolio features ${projects.length} projects:\n\n` +
      projects.map((p, i) => `${i + 1}. ${p.title}`).join('\n'),
      projects.map(p => ({ title: p.title, url: p.githubUrl }))
    );
  }

  if (matches.length > 0) {
    const selected = matches.slice(0, complex ? 4 : 2);

    return response(
      selected.map(describeProject).join('\n\n'),
      selected.map(p => ({
        title: p.title,
        url: p.githubUrl
      })),
      complex
    );
  }

  if (/\b(skills?|tech stack|technologies|programming languages)\b/i.test(q) && !complex) {
    return response(
      skillGroups
        .map(group => `${group.title}: ${group.skills.join(', ')}`)
        .join('\n\n'),
      [githubSource]
    );
  }

  if (/\b(hire|recruiter|job role|engineer|candidate|strengths|suitable|developer|career)\b/i.test(q)) {
    return response(
      'Vikash is a Computer Science Engineering graduate with practical portfolio experience across AI/ML, full-stack development, Salesforce and data analytics.\n\n' +
      'Relevant project evidence includes JARVIS Local AI, Salesforce CRM, ContentFlow AI and CampaignFlow AI.',
      projects.slice(0, 4).map(p => ({
        title: p.title,
        url: p.githubUrl
      })),
      true
    );
  }

  if (/\b(who is vikash|about vikash|introduce|background)\b/i.test(q)) {
    return response(
      `${profile.name} is a Computer Science Engineering graduate building projects in ${profile.interests.join(', ')}.`,
      [githubSource]
    );
  }

  return response(
    'I could not find a reliable answer in the portfolio. Try asking about a specific project, technology, education or internship.',
    [githubSource],
    false,
    false
  );
}

export function buildKnowledge(
  question: string,
  previousQuestion = ''
) {
  const selected = retrieve(question, previousQuestion);

  return JSON.stringify({
    profile,
    skills: skillGroups,
    projects: selected.length > 0 ? selected : projects,
    limitations: [
      'Portfolio projects are independent projects.',
      'Healthcare projects are research prototypes, not clinically validated or intended for medical advice.',
      'Do not claim unverified production deployments or employment.',
      'Agentforce configuration exposure only; activation and functional testing are not verified.',
      'Campaign delivery metrics are simulated.',
      'Trading simulations do not establish profitable trading performance.'
    ]
  });
}
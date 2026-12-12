import type { Profile } from '../core/types/profile';

export const profileData: Profile = {
  name: 'Lucas Bezerra',
  fullName: 'Lucas Bezerra da Cruz',
  role: {
    pt: 'Desenvolvedor full stack',
    en: 'Full stack developer',
  },
  headline: {
    pt: 'Construo sistemas que o serviço público usa todo dia — do banco de dados à tela.',
    en: 'I build systems the public service uses every day — from the database to the screen.',
  },
  intro: {
    pt: 'Trabalho na SUTINF, da SEMOB-DF, onde cuido de APIs, painéis de dados e sistemas de mobilidade urbana. Comecei como estagiário em 2024 e hoje sou gerente de infraestrutura e suporte — na prática, desenvolvo full stack.',
    en: 'I work at SUTINF, part of SEMOB-DF, where I look after APIs, data dashboards and urban mobility systems. I started as an intern in 2024 and today I am infrastructure and support manager — in practice, I develop full stack.',
  },
  about: [
    {
      pt: 'Sou formado em Análise e Desenvolvimento de Sistemas e trabalho com software desde 2024, quando entrei como estagiário na SUTINF, subsecretaria da SEMOB-DF. Em janeiro de 2026 assumi um cargo comissionado de gerente de infraestrutura e suporte. O cargo é de gestão, mas o meu dia a dia continua sendo código: desenvolvo full stack nos sistemas de mobilidade e fiscalização do órgão.',
      en: 'I have a degree in Systems Analysis and Development and have worked with software since 2024, when I joined SUTINF, a sub-secretariat of SEMOB-DF, as an intern. In January 2026 I took on a commissioned position as infrastructure and support manager. The role is managerial, but my day to day is still code: I develop full stack on the agency\u2019s mobility and inspection systems.',
    },
    {
      pt: 'No trabalho, já construí APIs REST, relatórios dinâmicos de auditoria em PDF e CSV, painéis de BI no Qlik Sense e o ecossistema digital de pontos de táxi, paradas de ônibus, pontos de apoio a motoristas de aplicativo e paraciclos. Também oriento os estagiários novos da equipe no onboarding de 40 dias. Fora do expediente, estudo e faço projetos próprios — dois deles estão no ar e dá para testar aqui embaixo.',
      en: 'At work, I have built REST APIs, dynamic PDF and CSV audit reports, BI dashboards in Qlik Sense, and the digital ecosystem for taxi points, bus stops, ride-hailing driver support points and bike racks. I also mentor new interns through their 40-day onboarding. Outside work, I study and build my own projects — two of them are live and you can try them below.',
    },
    {
      pt: 'Gosto de código limpo, de entender o problema antes de sair programando e de entregar coisa que funciona de verdade, não só na apresentação.',
      en: 'I like clean code, understanding the problem before I start programming, and shipping things that actually work, not just in the presentation.',
    },
  ],
  facts: [
    {
      label: { pt: 'Hoje', en: 'Currently' },
      value: {
        pt: 'Gerente de infraestrutura e suporte na SEMOB-DF/SUTINF (cargo comissionado), atuando como desenvolvedor full stack',
        en: 'Infrastructure and support manager at SEMOB-DF/SUTINF (commissioned position), working as a full stack developer',
      },
    },
    {
      label: { pt: 'Formação', en: 'Education' },
      value: {
        pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas — Universidade Estácio de Sá, 2025',
        en: 'Technologist degree in Systems Analysis and Development — Universidade Estácio de Sá, 2025',
      },
    },
    {
      label: { pt: 'Inglês', en: 'English' },
      value: {
        pt: 'Leitura técnica intermediária e conversação básica',
        en: 'Intermediate technical reading and basic conversation',
      },
    },
  ],
  email: 'lucasbezerracrz@gmail.com',
  stackStrip: [
    'Java & Spring Boot',
    'TypeScript',
    'Node.js & NestJS',
    'React',
    'PostgreSQL',
    'Docker',
    'Qlik Sense',
  ],
  socialLinks: [
    {
      platform: 'github',
      label: 'GitHub',
      url: 'https://github.com/lucassoneca',
      username: 'lucassoneca',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/lucasbezerradev/',
      username: 'lucasbezerradev',
    },
    {
      platform: 'email',
      label: 'E-mail',
      url: 'mailto:lucasbezerracrz@gmail.com',
      username: 'lucasbezerracrz@gmail.com',
    },
  ],
};

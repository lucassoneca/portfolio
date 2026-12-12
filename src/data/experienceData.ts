import type { EducationItem, ExperienceItem } from '../core/types/experience';

export const experienceData: ExperienceItem[] = [
  {
    id: 'semob-gerente',
    role: {
      pt: 'Gerente de infraestrutura e suporte',
      en: 'Infrastructure and support manager',
    },
    company: 'SEMOB-DF / SUTINF',
    employmentNote: {
      pt: 'Cargo comissionado · na prática, desenvolvedor full stack',
      en: 'Commissioned position · in practice, full stack developer',
    },
    period: { pt: 'jan/2026 — atual', en: 'Jan 2026 — present' },
    current: true,
    summary: {
      pt: 'Assumi a gerência em janeiro de 2026, depois de um ano e meio como estagiário na mesma equipe. Continuo desenvolvendo: é a parte do trabalho que mais gosto e onde mais entrego.',
      en: 'I took over as manager in January 2026, after a year and a half as an intern on the same team. I still develop: it is the part of the job I like most and where I deliver the most.',
    },
    highlights: [
      {
        pt: 'APIs REST para sistemas de mobilidade urbana e fiscalização',
        en: 'REST APIs for urban mobility and inspection systems',
      },
      {
        pt: 'Relatórios dinâmicos de auditoria em PDF e CSV',
        en: 'Dynamic PDF and CSV audit reports',
      },
      {
        pt: 'Ecossistema digital de pontos de táxi, paradas de ônibus, pontos de apoio a motoristas de aplicativo e paraciclos',
        en: 'Digital ecosystem for taxi points, bus stops, ride-hailing driver support points and bike racks',
      },
      {
        pt: 'Painéis de BI no Qlik Sense, incluindo LAI e pagamentos a operadores',
        en: 'BI dashboards in Qlik Sense, including freedom-of-information (LAI) and operator payments',
      },
      {
        pt: 'Onboarding e mentoria de estagiários novos, num ciclo de 40 dias',
        en: 'Onboarding and mentoring new interns, in a 40-day cycle',
      },
      {
        pt: 'CI/CD com GitLab e análise de qualidade com SonarQube',
        en: 'CI/CD with GitLab and code quality analysis with SonarQube',
      },
    ],
    technologies: ['Java', 'Spring Boot', 'TypeScript', 'Node.js', 'React', 'PostgreSQL', 'Oracle', 'SQL Server', 'Qlik Sense', 'Docker', 'GitLab CI/CD', 'SonarQube'],
  },
  {
    id: 'semob-estagiario',
    role: { pt: 'Estagiário de desenvolvimento', en: 'Software development intern' },
    company: 'SEMOB-DF / SUTINF',
    period: { pt: 'mai/2024 — dez/2025', en: 'May 2024 — Dec 2025' },
    current: false,
    summary: {
      pt: 'Entrei como estagiário e fui pegando responsabilidade aos poucos: comecei no frontend, passei para o backend e terminei o estágio entregando funcionalidade completa, da tela ao banco.',
      en: 'I joined as an intern and took on responsibility gradually: I started on the frontend, moved to the backend, and finished the internship shipping complete features, from screen to database.',
    },
    highlights: [
      {
        pt: 'Frontend em React com geolocalização',
        en: 'React frontend with geolocation',
      },
      {
        pt: 'Manutenção de serviços em Java Spring Boot e Node.js com NestJS',
        en: 'Maintaining Java Spring Boot and Node.js/NestJS services',
      },
      {
        pt: 'Aplicativo mobile de fiscalização em campo',
        en: 'Mobile app for field inspection',
      },
      {
        pt: 'Mapeamento de terminais e garagens no QGIS, com dados em PostGIS',
        en: 'Mapping terminals and garages in QGIS, with data in PostGIS',
      },
    ],
    technologies: ['React', 'Java', 'Spring Boot', 'Node.js', 'NestJS', 'PostGIS', 'QGIS'],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'ads-estacio',
    title: {
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      en: 'Technologist degree in Systems Analysis and Development',
    },
    institution: { pt: 'Universidade Estácio de Sá', en: 'Universidade Estácio de Sá' },
    period: { pt: 'concluído em 2025', en: 'completed in 2025' },
  },
  {
    id: 'qlik-sense',
    title: { pt: 'Qlik Sense Server/Developer I e II', en: 'Qlik Sense Server/Developer I and II' },
    institution: { pt: 'Formação em BI e painéis de dados', en: 'Training in BI and data dashboards' },
    period: { pt: 'cursos concluídos', en: 'courses completed' },
  },
  {
    id: 'alura-oracle-one',
    title: { pt: 'Alura + Oracle ONE — Backend', en: 'Alura + Oracle ONE — Backend' },
    institution: { pt: 'Trilha de desenvolvimento backend em Java', en: 'Java backend development track' },
    period: { pt: 'curso concluído', en: 'course completed' },
  },
  {
    id: 'ingles',
    title: { pt: 'Inglês', en: 'English' },
    institution: {
      pt: 'Leitura técnica intermediária, conversação básica',
      en: 'Intermediate technical reading, basic conversation',
    },
    period: { pt: 'em evolução', en: 'in progress' },
  },
];

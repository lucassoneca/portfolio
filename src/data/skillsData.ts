import type { SkillGroup } from '../core/types/skill';

const same = (name: string) => ({ pt: name, en: name });

export const skillsData: SkillGroup[] = [
  {
    id: 'backend',
    title: { pt: 'Backend', en: 'Backend' },
    description: {
      pt: 'Onde passo a maior parte do tempo: APIs e regras de negócio.',
      en: 'Where I spend most of my time: APIs and business rules.',
    },
    skills: [
      { name: same('Java & Spring Boot'), level: 'advanced', years: 3 },
      { name: same('TypeScript, Node.js & NestJS'), level: 'advanced', years: 2 },
      { name: same('APIs REST'), level: 'advanced', years: 2 },
      { name: same('JUnit'), level: 'intermediate', years: 2 },
    ],
  },
  {
    id: 'frontend',
    title: { pt: 'Frontend', en: 'Frontend' },
    description: {
      pt: 'Interfaces que as pessoas usam todo dia, sem complicar.',
      en: 'Interfaces people use every day, without overcomplicating.',
    },
    skills: [
      { name: same('React'), level: 'advanced', years: 2 },
      { name: same('TypeScript'), level: 'advanced', years: 2 },
      { name: { pt: 'UX/UI (conhecimento de design)', en: 'UX/UI (design knowledge)' }, level: 'intermediate' },
    ],
  },
  {
    id: 'dados-bi',
    title: { pt: 'Dados e BI', en: 'Data and BI' },
    description: {
      pt: 'Banco de dados, geodados e painéis para decisão.',
      en: 'Databases, geospatial data and dashboards for decision-making.',
    },
    skills: [
      { name: same('PostgreSQL & PostGIS'), level: 'advanced', years: 2 },
      { name: same('Qlik Sense'), level: 'advanced', years: 2 },
      { name: same('Oracle & SQL Server'), level: 'intermediate', years: 2 },
      { name: { pt: 'QGIS e dados geoespaciais', en: 'QGIS and geospatial data' }, level: 'intermediate', years: 2 },
    ],
  },
  {
    id: 'devops-qualidade',
    title: { pt: 'DevOps e qualidade', en: 'DevOps and quality' },
    description: {
      pt: 'Entregar com segurança e manter o código saudável.',
      en: 'Shipping safely and keeping the codebase healthy.',
    },
    skills: [
      { name: same('Git & GitLab CI/CD'), level: 'advanced', years: 2 },
      { name: same('Docker'), level: 'intermediate', years: 2 },
      { name: same('SonarQube'), level: 'intermediate', years: 1 },
      { name: same('Clean Code & SOLID'), level: 'advanced' },
    ],
  },
];

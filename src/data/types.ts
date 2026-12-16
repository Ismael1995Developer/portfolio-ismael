import type { ImageMetadata } from 'astro';

/** Link externo exibido no site. */
export interface ExternalLink {
  label: string;
  url: string;
}

/** Foto do perfil. `isPlaceholder` = arte neutra provisória (ainda não é a foto real). */
export interface ProfilePhoto {
  src: ImageMetadata;
  alt: string;
  isPlaceholder: boolean;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  /** Marca pessoal secundária. */
  brand: string;
  role: string;
  location: { city: string; state: string; stateCode: string; country: string };
  /** Selo de disponibilidade no topo. `enabled: false` esconde sem mexer nos componentes. */
  availability: { enabled: boolean; label: string };
  hero: {
    subtitle: string;
    headline: string;
    description: string;
    /** Principais tecnologias (lista curta para recrutadores). */
    stack: string[];
    /** Diferenciais complementares. */
    extras: string[];
    /** Chaves do cartão de código decorativo. */
    code: { stack: string; integrates: string; ai: string; deploy: string; ship: string };
  };
  about: {
    lead: string;
    paragraphs: string[];
    closing: string;
    /** Trilha da carreira, da base técnica à atuação atual. */
    journey: { title: string; detail: string }[];
    strengths: { title: string; text: string }[];
  };
  current: { company: string; role: string; since: string };
  parallel: { company: string; description: string; url?: string };
  photos: { hero: ProfilePhoto; about: ProfilePhoto; professional: ProfilePhoto };
}

/**
 * `pratica`: usada em projetos reais ou no trabalho.
 * `estudo`: em estudo ou experimentação.
 */
export type SkillLevel = 'pratica' | 'estudo';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export type SkillIcon = 'layout' | 'server' | 'database' | 'cloud' | 'bot' | 'building' | 'shield' | 'book';

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  /** Tamanho do card no bento grid (colunas de 6 no desktop). */
  span: 2 | 3 | 4 | 6;
  featured?: boolean;
  /** Grupo só de estudos (não é experiência profissional). */
  study?: boolean;
  skills: Skill[];
}

export type ProjectCategory = 'saas' | 'fullstack' | 'ia' | 'integracao' | 'web' | 'devops';

export type ProjectStatus = 'producao' | 'desenvolvimento' | 'continuo' | 'interno';

export interface ProjectScreenshot {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** Endereço do site mostrado na captura (vira link na legenda). */
  url?: string;
  device?: 'desktop' | 'mobile';
}

/** Funcionalidades separadas por maturidade. Só entra o que foi confirmado no código ou pelo dono. */
export interface ProjectFeatures {
  implemented: string[];
  experimental?: string[];
  planned?: string[];
}

export type DiagramId = 'legispro' | 'leadforge' | 'myfamily-integracao' | 'myfamily-crm' | 'ia-atendimento' | 'agentes' | 'mcp' | 'website' | 'infra';

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** Resumo curto do card e da meta description. */
  summary: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Aparece entre os destaques iniciais da home (os demais ficam em "Ver todos"). */
  featured?: boolean;
  context: string;
  problem: string;
  solution: string;
  role: string;
  tech: string[];
  features: ProjectFeatures;
  challenges: string[];
  /** Resultados comprovados e autorizados. Vazio = seção não aparece. */
  results: string[];
  architecture?: DiagramId;
  /** Capturas reais sem dados de clientes. Vazio = seção não aparece. */
  screenshots: ProjectScreenshot[];
  cover: ImageMetadata;
  /** Texto alternativo da capa quando ela é uma captura real; vazio = imagem decorativa. */
  coverAlt?: string;
  links: { demo?: ExternalLink; repo?: ExternalLink };
  /** Observação curta exibida no estudo de caso (ex.: repositório privado). */
  note?: string;
  /** Projeto corporativo: diagramas genéricos e sem dados internos. */
  confidential?: boolean;
}

/** Textos de um projeto em outro idioma (o resto vem do projeto em português). */
export type ProjectText = Pick<Project, 'name' | 'tagline' | 'summary' | 'context' | 'problem' | 'solution' | 'role' | 'features' | 'challenges' | 'results'> & {
  note?: string;
  coverAlt?: string;
  /** Textos alternativos das capturas, na mesma ordem de `screenshots`. */
  screenshotAlts?: string[];
  links?: { demo?: string; repo?: string };
};

export interface Experience {
  company: string;
  role: string;
  period: { start: string; end: string | null; label: string };
  summary: string;
  activities: string[];
  current?: boolean;
}

export interface EducationItem {
  title: string;
  institution?: string;
  /** Ano de conclusão ou situação. */
  detail?: string;
  kind: 'concluida' | 'andamento';
}

export interface Course {
  title: string;
  detail?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  practices: string[];
}

export interface DiagramNode {
  id: string;
  label: string;
  detail?: string;
}

export interface Diagram {
  title: string;
  /** Diagrama genérico/ilustrativo (projetos corporativos). */
  illustrative?: boolean;
  columns: { title: string; nodes: DiagramNode[] }[];
  edges: { from: string; to: string; label: string }[];
}

/** Canais de contato. `enabled: false` tira o canal do site e dos dados estruturados. */
export interface Contact {
  email: { enabled: boolean; address: string };
  /** Somente dígitos com DDI e DDD, ex.: 5554999999999. */
  whatsapp: { enabled: boolean; number: string };
  linkedin: { enabled: boolean; url: string };
  github: { enabled: boolean; url: string };
  instagram: { enabled: boolean; url: string };
  /** PDF em /public. */
  resume: { enabled: boolean; path: string };
}

export interface NavItem {
  id: string;
  label: string;
  /** Endereço limpo da seção no idioma da página. */
  path: string;
}

/** Indicador profissional da seção logo após o topo. */
export interface Metric {
  /** Valor final (número inteiro). */
  value: number;
  /** Texto antes/depois do número, ex.: "+" em "7 mil+" ou "~" em "~1.800". */
  prefix?: string;
  suffix?: string;
  /** Formata como ano (sem separador de milhar) e sem contagem desde zero. */
  year?: boolean;
  label: string;
  detail?: string;
}

/** Trecho real de código exibido em “Decisões de engenharia”. */
export interface CodeExcerpt {
  /** Caminho do arquivo no repositório. */
  file: string;
  /** Link para o arquivo no GitHub (repositório público). */
  url: string;
  language: 'ts' | 'yaml';
  /** Código já resumido (linhas omitidas marcadas com // …) e revisado: sem segredos nem dados internos. */
  code: string;
}

export interface EngineeringDecision {
  /** Tema: modelagem, API, multi-tenant, autenticação, erros, validação, testes, CI, infraestrutura. */
  topic: string;
  title: string;
  text: string;
  excerpt?: CodeExcerpt;
}

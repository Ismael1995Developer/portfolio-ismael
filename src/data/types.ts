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
  role: string;
  location: { city: string; state: string; stateCode: string; country: string };
  hero: { greeting: string; subtitle: string; description: string };
  about: { lead: string; paragraphs: string[]; closing: string };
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

export type SkillIcon = 'layout' | 'server' | 'database' | 'cloud' | 'bot' | 'building' | 'shield';

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  /** Tamanho do card no bento grid (colunas de 6 no desktop). */
  span: 2 | 3 | 4 | 6;
  featured?: boolean;
  skills: Skill[];
}

export type ProjectCategory = 'produto' | 'ia' | 'integracao' | 'web' | 'infra';

export type ProjectStatus = 'producao' | 'desenvolvimento' | 'continuo' | 'interno';

export interface ProjectScreenshot {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** Endereço do site mostrado na captura (vira link na legenda). */
  url?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  problem: string;
  solution: string;
  highlights: string[];
  role: string;
  tech: string[];
  /** Resultados comprovados e autorizados. Vazio = seção não aparece. */
  results: string[];
  /** Capturas sem dados de clientes. Vazio = seção não aparece. */
  screenshots: ProjectScreenshot[];
  cover: ImageMetadata;
  /** Texto alternativo da capa quando ela é uma captura real; vazio = imagem decorativa. */
  coverAlt?: string;
  links: { demo?: ExternalLink; repo?: ExternalLink };
  /** Observação curta exibida no estudo de caso (ex.: repositório privado). */
  note?: string;
}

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
  kind: 'concluida' | 'andamento' | 'estudo' | 'interesse';
  description?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

/** Canais de contato. `null` = não publicado até ser confirmado. */
export interface Contact {
  linkedin: ExternalLink;
  github: ExternalLink;
  email: string | null;
  /** Somente dígitos com DDI, ex.: 5554999999999. */
  whatsapp: string | null;
  /** Caminho em /public, ex.: /documents/curriculo-jose-ismael-correia.pdf */
  resume: string | null;
}

export interface NavItem {
  id: string;
  label: string;
}

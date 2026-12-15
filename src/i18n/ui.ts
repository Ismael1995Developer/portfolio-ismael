/**
 * Textos fixos da interface. O conteúdo profissional fica em `src/data/`.
 *
 * Para uma versão em inglês no futuro: adicionar `en` aqui com as mesmas chaves,
 * criar `src/data/en/` com os dados traduzidos e as páginas em `src/pages/en/`.
 */
import { defaultLang } from '../config/site.ts';

export const languages = { 'pt-BR': 'Português (Brasil)' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  'pt-BR': {
    'skip': 'Pular para o conteúdo',
    'nav.label': 'Navegação principal',
    'nav.open': 'Abrir menu',
    'nav.close': 'Fechar menu',
    'cta.contact': 'Vamos conversar',
    'cta.resume': 'Currículo',
    'hero.projects': 'Conheça meus projetos',
    'hero.github': 'Acesse meu GitHub',
    'hero.location': 'Caxias do Sul, RS',
    'about.eyebrow': 'Sobre mim',
    'about.title': 'Tecnologia para resolver problemas reais',
    'about.facts': 'Resumo profissional',
    'about.fact.location': 'Localização',
    'about.fact.current': 'Atualmente',
    'about.fact.parallel': 'Em paralelo',
    'about.fact.education': 'Formação',
    'skills.eyebrow': 'Competências',
    'skills.title': 'Stack e áreas de atuação',
    'skills.intro': 'Tecnologias organizadas por área. As marcadas como “em estudo” estão em aprendizado ou experimentação; as demais já foram usadas em projetos reais ou no trabalho.',
    'skills.legend.pratica': 'Usada em projetos',
    'skills.legend.estudo': 'Em estudo',
    'projects.eyebrow': 'Projetos',
    'projects.title': 'Projetos em destaque',
    'projects.intro': 'Produtos próprios, integrações corporativas e soluções de automação. Cada projeto tem um estudo de caso com problema, solução e tecnologias.',
    'projects.filter': 'Filtrar projetos por categoria',
    'projects.all': 'Todos',
    'projects.count.one': '1 projeto exibido',
    'projects.count.many': '{n} projetos exibidos',
    'projects.case': 'Ver estudo de caso',
    'process.eyebrow': 'Como eu trabalho',
    'process.title': 'Do problema à solução em produção',
    'process.intro': 'Uma visão de engenharia que conecta a necessidade do negócio à solução técnica.',
    'experience.eyebrow': 'Experiência',
    'experience.title': 'Trajetória profissional',
    'experience.current': 'Atual',
    'entrepreneurship.eyebrow': 'Empreendedorismo',
    'entrepreneurship.title': 'Projetos independentes',
    'entrepreneurship.visit': 'Conhecer a LeadForge Digital',
    'education.eyebrow': 'Formação',
    'education.title': 'Formação e desenvolvimento contínuo',
    'education.concluida': 'Formação concluída',
    'education.andamento': 'Em andamento',
    'about.fact.studying': 'cursando',
    'education.estudo': 'Estudos independentes',
    'education.interesse': 'Próximos passos de interesse',
    'contact.eyebrow': 'Contato',
    'contact.email': 'E-mail',
    'contact.whatsapp': 'WhatsApp',
    'contact.resume': 'Baixar currículo',
    'case.back': 'Voltar aos projetos',
    'case.problem': 'Problema identificado',
    'case.solution': 'Solução desenvolvida',
    'case.highlights': 'Destaques',
    'case.role': 'Minha participação',
    'case.tech': 'Tecnologias utilizadas',
    'case.results': 'Resultados',
    'case.screenshots': 'Capturas de tela',
    'case.status': 'Status',
    'case.links': 'Links',
    'case.next': 'Próximo projeto',
    'footer.built': 'Site estático feito com Astro.',
    'footer.top': 'Voltar ao topo',
    'notfound.title': 'Página não encontrada',
    'notfound.text': 'O endereço acessado não existe ou foi movido.',
    'notfound.back': 'Ir para a página inicial',
    'external': '(abre em nova aba)',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt-BR'];

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: UiKey, vars?: Record<string, string | number>): string {
    let text: string = ui[lang][key] ?? ui[defaultLang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
    return text;
  };
}

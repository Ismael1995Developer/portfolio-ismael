import type { Contact } from './types.ts';

/**
 * Canais de contato. Campos `null` não aparecem no site nem nos dados estruturados.
 * - email: ex. 'contato@ismaelcode.dev.br' (só após confirmação)
 * - whatsapp: só dígitos com DDI e DDD, ex. '5554999999999' (só após confirmação)
 * - resume: coloque o PDF em public/documents/ e informe o caminho, ex. '/documents/curriculo-jose-ismael-correia.pdf'
 */
export const contact: Contact = {
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ismaelanalistasistemas' },
  github: { label: 'GitHub', url: 'https://github.com/Ismael1995Developer' },
  email: null,
  whatsapp: null,
  resume: null,
};

export const contactSection = {
  title: 'Vamos construir a próxima solução?',
  description:
    'Estou aberto a oportunidades profissionais, novos desafios em tecnologia, desenvolvimento de software e colaboração em projetos inovadores.',
};

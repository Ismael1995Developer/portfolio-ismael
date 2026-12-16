import type { Metric } from './types.ts';
import type { Lang } from '../i18n/langs.ts';
import { projects } from './projects.ts';

/**
 * Indicadores logo após o topo. Só números reais e autorizados pelo dono (MyFamily: autorizados em 15/12/2026).
 * Nada de faturamento, clientes ou números corporativos sem autorização.
 */
export function getMetrics(lang: Lang): Metric[] {
  const en = lang === 'en';
  return [
    {
      value: 7000,
      suffix: '+',
      label: en ? 'CRM records migrated and cleaned' : 'registros de CRM migrados e saneados',
      detail: 'MyFamily Brasil',
    },
    {
      value: 1800,
      prefix: '~',
      label: en ? 'products with synced inventory' : 'produtos com estoque sincronizado',
      detail: 'MyFamily Brasil',
    },
    {
      value: projects.length,
      label: en ? 'documented case studies' : 'estudos de caso documentados',
      detail: en ? 'SaaS, integrations, AI and web' : 'SaaS, integrações, IA e web',
    },
    {
      value: 2016,
      year: true,
      label: en ? 'start of my technical career' : 'início da trajetória técnica',
      detail: en ? 'from electronics to software' : 'da eletrônica ao software',
    },
  ];
}

/** Número formatado no idioma da página (7.000 / 7,000); ano sem separador. */
export function formatMetric(metric: Metric, lang: Lang): string {
  const n = metric.year ? String(metric.value) : new Intl.NumberFormat(lang).format(metric.value);
  return `${metric.prefix ?? ''}${n}${metric.suffix ?? ''}`;
}

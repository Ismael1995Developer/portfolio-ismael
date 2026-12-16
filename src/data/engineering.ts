import type { EngineeringDecision } from './types.ts';
import type { Lang, Localized } from '../i18n/langs.ts';

/**
 * “Decisões de engenharia” dos principais estudos de caso.
 *
 * Os trechos de código são reais, copiados dos repositórios públicos (branch main) e só resumidos:
 * linhas omitidas aparecem como `// …`. Antes de trocar um trecho, confira que ele não tem segredos,
 * endereços internos, dados de clientes ou nomes de variáveis de ambiente sensíveis.
 * Projetos corporativos (MyFamily) não têm código publicado: só as decisões.
 */

const legisproRepo = 'https://github.com/Ismael1995Developer/legispro/blob/main';
const leadforgeRepo = 'https://github.com/Ismael1995Developer/leadforge_digital/blob/main';

const code = {
  tenantContext: {
    file: 'src/lib/tenant/context.ts',
    url: `${legisproRepo}/src/lib/tenant/context.ts`,
    language: 'ts',
    code: `export async function requireTenantPermission(
  resource: string,
  action: PermissionAction,
): Promise<{
  user: CurrentUser;
  scope: PermissionScope;
  tenant: TenantContext;
  scopeCtx: ScopeContext;
}> {
  // resolve o escritório ANTES de calcular permissões, e
  // calcula as permissões NELE (vínculo daquele escritório).
  const user = await requireAuth();
  const tenant = await resolveTenantContext(user);
  const scope = await authorizeInTenant(user, resource, action);
  assertResourceEnabled(tenant.modules, resource);
  assertActionAllowed(tenant, action);
  const scopeCtx: ScopeContext = await scopeContextFor(
    user.id,
    scope,
    tenant.tenantId,
  );
  return { user, scope, tenant, scopeCtx };
}`,
  },
  cancelRoute: {
    file: 'src/app/api/painel/acordos/[id]/cancelar/route.ts',
    url: `${legisproRepo}/src/app/api/painel/acordos/%5Bid%5D/cancelar/route.ts`,
    language: 'ts',
    code: `export async function POST(req: NextRequest, { params }: Params) {
  try {
    const { user, tenant, scope, scopeCtx } = await requireTenantPermission(
      "agreements",
      "EDIT",
    );
    const id = parsePositiveId((await params).id, "Acordo");

    const existing = await getAgreement(id, tenant.tenantId);
    if (!existing) {
      return NextResponse.json({ error: "Acordo não encontrado" }, { status: 404 });
    }
    if (!isOwnerInScope(scope, existing.responsibleId, scopeCtx)) {
      return NextResponse.json({ error: "Você não tem permissão sobre este acordo." }, { status: 403 });
    }

    const parsed = cancelAgreementSchema.safeParse(
      await req.json().catch(() => undefined),
    );
    if (!parsed.success)
      return invalidInputResponse(parsed.error, "Informe o motivo do cancelamento (3 a 500 caracteres).");
    // …
  } catch (error) {
    return handleApiError(error);
  }
}`,
  },
  legisproCi: {
    file: '.github/workflows/ci.yml',
    url: `${legisproRepo}/.github/workflows/ci.yml`,
    language: 'yaml',
    code: `on:
  push:
    branches: ["**"]
  pull_request:

jobs:
  ci:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      # …
      - name: Validar schema Prisma
        run: npx prisma validate
      - name: Verificar tipos (TypeScript)
        run: npm run typecheck
      - name: Executar ESLint
        run: npm run lint
      - name: Verificar formatação (Prettier)
        run: npm run format:check
      - name: Executar testes
        run: npm test
      - name: Build da aplicação
        run: npm run build`,
  },
  authGuard: {
    file: 'Back_end/src/platform/auth.guard.ts',
    url: `${leadforgeRepo}/Back_end/src/platform/auth.guard.ts`,
    language: 'ts',
    code: `/** Marca a rota (ou o controller inteiro) como pública. */
export const Public = () => SetMetadata(ROTA_PUBLICA, true);

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(Reflector) private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const publica = this.reflector.getAllAndOverride<boolean>(ROTA_PUBLICA, [
      context.getHandler(),
      context.getClass(),
    ]);
    const tenantScoped =
      this.reflector.get<boolean>(ROTA_TENANT, context.getHandler()) === true;
    if (publica && tenantScoped) {
      // Configuração contraditória: falha fechada, nunca abre.
      throw new Error("Rota não pode ser pública e liberada a tenant SaaS.");
    }
    if (publica) return true;
    // …
    // Lança UnauthorizedError (401) — o filtro global responde no formato de
    // sempre.
    await requireAuth();
    return true;
  }
}`,
  },
} as const;

const decisions: Record<string, Localized<EngineeringDecision[]>> = {
  legispro: {
    'pt-BR': [
      {
        topic: 'Isolamento multi-tenant',
        title: 'Um único ponto de entrada para sessão, escritório e permissão',
        text: 'Toda rota de recurso começa por requireTenantPermission: ela autentica, resolve o escritório ativo, calcula a permissão dentro dele e confere se o módulo está liberado no plano. A rota recebe tudo pronto e não tem como esquecer uma etapa.',
        excerpt: code.tenantContext,
      },
      {
        topic: 'API, validação e erros',
        title: 'Consultas sempre filtradas pelo escritório e entrada validada com Zod',
        text: 'Os repositórios recebem o tenantId como parâmetro explícito (nunca injetado por mágica) e buscam registros por id e tenant juntos. Registro de outro escritório responde 404, sem revelar que existe; fora do escopo do usuário, 403. A entrada passa por um schema Zod e todos os erros saem por um tratador central, no mesmo formato.',
        excerpt: code.cancelRoute,
      },
      {
        topic: 'Modelagem de dados',
        title: 'Tenant direto ou herdado, decidido modelo a modelo',
        text: 'Cada modelo do Prisma foi classificado: os principais (clientes, processos, financeiro, contratos) têm tenantId próprio; os dependentes (parcelas, notas) herdam o isolamento do registro pai, que é sempre buscado já filtrado. As mudanças de esquema entram por migrações versionadas.',
      },
      {
        topic: 'Testes e integração contínua',
        title: 'CI que valida tudo sem tocar em banco real',
        text: 'Mais de 460 arquivos de teste com Vitest. A cada push o GitHub Actions valida o schema do Prisma, os tipos, o lint, a formatação, os testes e o build. Os testes de integração só rodam contra um banco de teste reconhecido; no CI eles ficam de fora de propósito.',
        excerpt: code.legisproCi,
      },
    ],
    en: [
      {
        topic: 'Multi-tenant isolation',
        title: 'One entry point for session, organization and permission',
        text: 'Every resource route starts with requireTenantPermission: it authenticates the user, resolves the active firm, computes the permission inside that firm and checks that the module is enabled in the plan. The route gets everything ready and cannot skip a step.',
        excerpt: code.tenantContext,
      },
      {
        topic: 'API, validation and errors',
        title: 'Queries always scoped to the firm, input validated with Zod',
        text: 'Repositories take tenantId as an explicit parameter (never injected implicitly) and look up records by id and tenant together. A record from another firm returns 404 without revealing it exists; outside the user’s scope, 403. Input goes through a Zod schema and every error leaves through one central handler, in the same format.',
        excerpt: code.cancelRoute,
      },
      {
        topic: 'Data modeling',
        title: 'Direct or inherited tenant, decided model by model',
        text: 'Each Prisma model was classified: core models (clients, cases, finance, contracts) have their own tenantId; dependent ones (installments, notes) inherit isolation from the parent record, which is always fetched already scoped. Schema changes ship as versioned migrations.',
      },
      {
        topic: 'Testing and continuous integration',
        title: 'CI that checks everything without touching a real database',
        text: 'More than 460 Vitest test files. On every push, GitHub Actions validates the Prisma schema, types, lint, formatting, tests and build. Integration tests only run against a recognized test database; in CI they are deliberately skipped.',
        excerpt: code.legisproCi,
      },
    ],
  },
  'leadforge-os': {
    'pt-BR': [
      {
        topic: 'Autenticação e permissões',
        title: 'Guard global que nega por padrão',
        text: 'Na API em NestJS, toda rota exige sessão do painel ou chave de API (com limite por chave). Rota pública é uma decisão explícita, marcada com @Public(), e uma configuração contraditória falha fechada em vez de abrir acesso. Permissões finas continuam nos guards de domínio.',
        excerpt: code.authGuard,
      },
      {
        topic: 'Arquitetura de APIs',
        title: 'Migração do Next.js para o NestJS um domínio por vez',
        text: 'As rotas saem do Next.js para a API em NestJS por domínio, mantendo a mesma sessão e o mesmo formato de erro, para que o painel não perceba a troca. O transporte do WhatsApp fica num gateway separado (Fastify e Baileys): uma queda de sessão não derruba a API.',
      },
      {
        topic: 'Testes e integração contínua',
        title: 'Workflows por serviço e bancos de teste descartáveis',
        text: 'Mais de mil arquivos de teste entre Vitest e Playwright, com workflows de CI separados para a aplicação, o gateway e o worker de prospecção. Testes de integração usam bancos descartáveis, nunca dados reais.',
      },
    ],
    en: [
      {
        topic: 'Authentication and permissions',
        title: 'A global guard that denies by default',
        text: 'In the NestJS API, every route requires a dashboard session or an API key (rate-limited per key). A public route is an explicit decision marked with @Public(), and a contradictory configuration fails closed instead of opening access. Fine-grained permissions stay in the domain guards.',
        excerpt: code.authGuard,
      },
      {
        topic: 'API architecture',
        title: 'Migrating from Next.js to NestJS one domain at a time',
        text: 'Routes move from Next.js to the NestJS API domain by domain, keeping the same session and error format so the dashboard never notices. WhatsApp transport lives in a separate gateway (Fastify and Baileys): a dropped session does not take the API down.',
      },
      {
        topic: 'Testing and continuous integration',
        title: 'Per-service workflows and disposable test databases',
        text: 'More than a thousand Vitest and Playwright test files, with separate CI workflows for the application, the gateway and the prospecting worker. Integration tests use disposable databases, never real data.',
      },
    ],
  },
  'integracoes-myfamily': {
    'pt-BR': [
      {
        topic: 'Arquitetura de integração',
        title: 'SharePoint como camada intermediária',
        text: 'Em vez de ligar o ERP direto na loja, os fluxos passam por uma camada no SharePoint que guarda o mapeamento de produtos e o registro de cada execução. Cada lado fica isolado do outro.',
      },
      {
        topic: 'Validação de entradas',
        title: 'SKU e EAN como chave, com validação antes de atualizar',
        text: 'ERP e loja identificam produtos de formas diferentes. O mapeamento por SKU e EAN virou a chave da integração, e cada item passa pelas validações antes de a loja ser atualizada.',
      },
      {
        topic: 'Tratamento de erros',
        title: 'Execuções rastreáveis',
        text: 'Cada execução gera log com o resultado por item. Uma falha pode ser encontrada e corrigida sem refazer a sincronização inteira da base de cerca de 1.800 produtos.',
      },
    ],
    en: [
      {
        topic: 'Integration architecture',
        title: 'SharePoint as an intermediate layer',
        text: 'Instead of wiring the ERP straight into the store, the flows go through a SharePoint layer that stores the product mapping and a record of every run. Each side stays isolated from the other.',
      },
      {
        topic: 'Input validation',
        title: 'SKU and EAN as the key, validated before updating',
        text: 'The ERP and the store identify products differently. SKU and EAN mapping became the key of the integration, and every item goes through validation before the store is updated.',
      },
      {
        topic: 'Error handling',
        title: 'Traceable runs',
        text: 'Every run logs a per-item result. A failure can be found and fixed without re-running the sync for the whole catalog of roughly 1,800 products.',
      },
    ],
  },
};

export function getEngineering(slug: string, lang: Lang): EngineeringDecision[] {
  return decisions[slug]?.[lang] ?? [];
}

/** Slugs com decisões publicadas (para testes). */
export const engineeringSlugs = Object.keys(decisions);

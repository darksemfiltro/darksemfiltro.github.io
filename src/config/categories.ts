export interface Category {
  slug: string;
  label: string;
}

export const CATEGORIES: Category[] = [
  { slug: 'inteligencia-artificial', label: 'Inteligência Artificial' },
  { slug: 'youtube', label: 'YouTube' },
  { slug: 'canais-dark', label: 'Canais Dark' },
  { slug: 'faceless', label: 'Faceless' },
  { slug: 'roteiros', label: 'Roteiros' },
  { slug: 'ferramentas', label: 'Ferramentas' },
  { slug: 'automacao', label: 'Automação' },
  { slug: 'monetizacao', label: 'Monetização' },
  { slug: 'estrategia', label: 'Estratégia' },
  { slug: 'edicao', label: 'Edição' },
  { slug: 'voz-e-audio', label: 'Voz e Áudio' },
  { slug: 'produtividade', label: 'Produtividade' },
  { slug: 'analise-de-mercado', label: 'Análise de Mercado' },
  { slug: 'realidade-do-nicho', label: 'Realidade do Nicho' },
];

export function getCategoryLabel(slug: string): string {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return cat?.label ?? slug;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

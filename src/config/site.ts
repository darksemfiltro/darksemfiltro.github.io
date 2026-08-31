export const SITE = {
  name: 'Dark Sem Filtro',
  description: 'Conhecimento prático para criadores de conteúdo. Sem promessas, sem fórmulas mágicas.',
  tagline: 'Conhecimento prático para criar conteúdo sem cair nas promessas do mercado.',
  url: 'https://darksemfiltro.github.io',
  // base: '/dark-sem-filtro', // Descomente se usar repositório que não é <user>.github.io
  language: 'pt-BR',
  author: 'Dark Sem Filtro',
  socialImage: '/social-card.png',
  favicon: '/favicon.svg',
} as const;

export const SOCIAL = {
  email: {
    url: 'mailto:contato.darksemfiltro@gmail.com',
    address: 'contato.darksemfiltro@gmail.com',
    label: 'E-mail',
  },
  youtube: {
    url: 'https://www.youtube.com/@darksemfiltro',
    label: 'YouTube',
  },
  github: {
    url: 'https://github.com/darksemfiltro',
    label: 'GitHub',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Vídeos', href: '/artigos/' },
  { label: 'Cursos', href: '/cursos/ia-para-criadores/' },
  { label: 'Guias', href: '/guias/' },
  { label: 'Ferramentas', href: '/ferramentas/' },
  { label: 'Recursos', href: '/recursos/' },
  { label: 'Glossário', href: '/glossario/' },
  { label: 'Sobre', href: '/sobre/' },
] as const;

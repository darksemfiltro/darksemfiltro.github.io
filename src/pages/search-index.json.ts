import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const tools = await getCollection('tools');
  const resources = await getCollection('resources');
  const docs = await getCollection('docs');

  // Mapear documentos
  const docItems = docs
    .filter((d) => !d.id.endsWith('404'))
    .map((d) => {
      let href = `/${d.id.replace(/\.mdx?$/, '')}/`;
      let type = 'Documento';
      let category = 'Geral';

      if (d.id.startsWith('cursos/')) {
        type = 'Curso';
        category = 'Cursos';
      } else if (d.id.startsWith('guias/')) {
        type = 'Guia';
        category = 'Guias';
      } else if (d.id.startsWith('glossario/')) {
        type = 'Glossário';
        category = 'Glossário';
      }

      return {
        title: d.data.title,
        excerpt: d.data.description || '',
        href,
        category,
        tags: d.data.tags || [],
        date: type,
        type,
      };
    });

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      excerpt: a.data.description,
      href: `/artigos/${a.id}/`,
      category: a.data.category,
      tags: a.data.tags || [],
      date: a.data.publishedAt.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }),
      type: a.data.type === 'video' ? 'Vídeo' : 'Artigo',
    })),
    ...tools.map((t) => ({
      title: t.data.title,
      excerpt: t.data.description,
      href: `/ferramentas/${t.id}/`,
      category: 'Ferramentas',
      tags: t.data.tags || [],
      date: t.data.language || 'Ferramenta',
      type: 'Ferramenta',
    })),
    ...resources.map((r) => ({
      title: r.data.title,
      excerpt: r.data.description,
      href: r.data.url,
      category: r.data.category,
      tags: r.data.tags || [],
      date: r.data.free ? 'Gratuito' : 'Pago',
      type: 'Recurso',
    })),
    ...docItems,
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

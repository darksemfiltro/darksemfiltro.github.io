import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET(context: { site: URL }) {
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const sortedArticles = articles.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: sortedArticles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publishedAt,
      link: `/artigos/${article.id}/`,
      categories: [article.data.category, ...article.data.tags],
    })),
    customData: `<language>${SITE.language}</language>`,
  });
}

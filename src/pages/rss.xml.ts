// From https://github.com/delucis/astro-blog-full-text-rss

import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import rss, { type RSSFeedItem } from '@astrojs/rss';

import { transform, walk } from 'ultrahtml';
import sanitize from 'ultrahtml/transformers/sanitize';
import MarkdownIt from 'markdown-it';

import { Global, getPostSlug } from '@src/config';
import aboutData from '@content/data/headers.json';

const description = aboutData.about.body || '';

export async function GET(context: APIContext) {
  let baseUrl = context.site?.href || Global.siteUrl;
  const parser = new MarkdownIt();

  if (baseUrl.at(-1) === '/') {
    baseUrl = baseUrl.slice(0, -1);
  }

  const posts = await getCollection('blog', ({ data }) => {
    return data.published === true && data.publishedDate !== undefined;
  });
  posts.sort((a, b) => b.data.publishedDate!.getTime() - a.data.publishedDate!.getTime());

  const feedItems: RSSFeedItem[] = [];
  for (const post of posts) {
    const content = await transform(parser.render(post.body || ''), [
      async (node) => {
        await walk(node, (node) => {
          if (node.name === 'a' && node.attributes.href?.startsWith('/')) {
            node.attributes.href = baseUrl + node.attributes.href;
          }
          if (node.name === 'img' && node.attributes.src?.startsWith('/')) {
            node.attributes.src = baseUrl + node.attributes.src;
          }
        });
        return node;
      },
      sanitize({ dropElements: ['script', 'style'] }),
    ]);
    feedItems.push({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedDate,
      link: `/blog/${getPostSlug(post.id)}/`,
      content,
    });
  }

  return rss({
    title: Global.name,
    description: description,
    site: baseUrl,
    items: feedItems,
  });
}

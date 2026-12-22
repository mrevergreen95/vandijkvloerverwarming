import { blogPosts } from '@/lib/data';

export async function GET() {
  const body = JSON.stringify(
    blogPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      image: p.image,
      date: p.date,
      url: `/blog/${p.slug}`,
    }))
  );
  return new Response(body, { headers: { 'Content-Type': 'application/json' } });
}

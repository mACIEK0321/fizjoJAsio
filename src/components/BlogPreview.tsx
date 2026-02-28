import Link from "next/link";
import { client } from "@/lib/sanity/client";
import { latestPostsQuery } from "@/lib/sanity/queries";
import type { Post } from "@/lib/types";
import AnimatedSection from "./AnimatedSection";

// Demo data fallback when Sanity is not configured
const demoPosts: Post[] = [
  {
    _id: "1",
    title: "Jak dbać o kręgosłup przy pracy zdalnej?",
    slug: { current: "jak-dbac-o-kregoslup" },
    excerpt:
      "Praca zdalna niesie ze sobą wiele wyzwań dla naszego kręgosłupa. Dowiedz się, jakie nawyki warto wdrożyć, by uniknąć bólu pleców.",
    author: "Jan Kowalski",
    publishedAt: "2025-12-15",
  },
  {
    _id: "2",
    title: "5 ćwiczeń na ból szyi — rób je codziennie",
    slug: { current: "cwiczenia-na-bol-szyi" },
    excerpt:
      "Napięcie w szyi to plaga współczesności. Oto pięć prostych ćwiczeń, które przyniosą Ci ulgę w zaledwie kilka minut dziennie.",
    author: "Anna Nowak",
    publishedAt: "2025-11-28",
  },
  {
    _id: "3",
    title: "Kiedy udać się do fizjoterapeuty?",
    slug: { current: "kiedy-do-fizjoterapeuty" },
    excerpt:
      "Wiele osób zwleka z wizytą u fizjoterapeuty, myśląc że ból minie sam. Sprawdź, jakie sygnały powinny Cię skłonić do wizyty.",
    author: "Jan Kowalski",
    publishedAt: "2025-11-10",
  },
];

async function getPosts(): Promise<Post[]> {
  try {
    const posts = await client.fetch(latestPostsQuery);
    return posts && posts.length > 0 ? posts : demoPosts;
  } catch {
    return demoPosts;
  }
}

export default async function BlogPreview() {
  const posts = await getPosts();

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="mb-2 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700">
            Blog
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Najnowsze artykuły
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Praktyczna wiedza z zakresu fizjoterapii, rehabilitacji i zdrowego stylu życia.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <AnimatedSection key={post._id} delay={index * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-lg">
                {/* Image placeholder */}
                <div className="aspect-[16/10] bg-gradient-to-br from-primary-50 to-primary-100">
                  <div className="flex h-full items-center justify-center">
                    <svg
                      className="h-12 w-12 text-primary/25"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {post.publishedAt && (
                    <time className="text-xs font-medium text-muted-foreground">
                      {new Date(post.publishedAt).toLocaleDateString("pl-PL", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  )}
                  <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="mt-4 flex items-center justify-between">
                    {post.author && (
                      <span className="text-xs text-muted-foreground">
                        {post.author}
                      </span>
                    )}
                    <Link
                      href={`/blog/${post.slug.current}`}
                      className="inline-flex items-center text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                    >
                      Czytaj więcej
                      <svg
                        className="ml-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary/20 px-8 py-3 text-base font-semibold text-primary transition-all hover:border-primary/40 hover:bg-primary-50"
          >
            Wszystkie artykuły
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

import Link from "next/link";
import { client } from "@/lib/sanity/client";
import { postsQuery } from "@/lib/sanity/queries";
import type { Post } from "@/lib/types";
import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Blog — FizjoJasio",
  description: "Artykuły o fizjoterapii, rehabilitacji i zdrowym stylu życia.",
};

// Demo data fallback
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
  {
    _id: "4",
    title: "Rehabilitacja po operacji kolana — co musisz wiedzieć",
    slug: { current: "rehabilitacja-po-operacji-kolana" },
    excerpt:
      "Operacja to dopiero początek drogi. Poznaj kluczowe etapy rehabilitacji, które zapewnią pełen powrót do sprawności.",
    author: "Anna Nowak",
    publishedAt: "2025-10-20",
  },
  {
    _id: "5",
    title: "Kinesiotaping — czym jest i komu pomaga?",
    slug: { current: "kinesiotaping-czym-jest" },
    excerpt:
      "Kolorowe plastry na ciałach sportowców to nie moda — to kinesiotaping. Poznaj zasady działania i zastosowania tej metody.",
    author: "Jan Kowalski",
    publishedAt: "2025-09-05",
  },
];

async function getPosts(): Promise<Post[]> {
  try {
    const posts = await client.fetch(postsQuery);
    return posts && posts.length > 0 ? posts : demoPosts;
  } catch {
    return demoPosts;
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="min-h-screen bg-white pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="mb-2 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700">
            Blog
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Nasze artykuły
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Praktyczna wiedza z zakresu fizjoterapii, rehabilitacji i zdrowego
            stylu życia.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <AnimatedSection key={post._id} delay={index * 0.08}>
              <Link href={`/blog/${post.slug.current}`} className="group block">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-lg">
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
                    <h2 className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    )}
                    {post.author && (
                      <p className="mt-4 text-xs text-muted-foreground">
                        {post.author}
                      </p>
                    )}
                  </div>
                </article>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Powrót na stronę główną
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

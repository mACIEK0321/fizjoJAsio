import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@/lib/sanity/client";
import { postBySlugQuery, postSlugsQuery } from "@/lib/sanity/queries";
import type { Post } from "@/lib/types";
import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";

// Demo articles
const demoArticles: Record<string, { post: Post; content: string }> = {
  "jak-dbac-o-kregoslup": {
    post: {
      _id: "1",
      title: "Jak dbać o kręgosłup przy pracy zdalnej?",
      slug: { current: "jak-dbac-o-kregoslup" },
      excerpt:
        "Praca zdalna niesie ze sobą wiele wyzwań dla naszego kręgosłupa.",
      author: "Jan Kowalski",
      publishedAt: "2025-12-15",
    },
    content: `
      <p>Praca zdalna stała się codziennością dla milionów ludzi. Niestety, warunki ergonomiczne w domowym biurze często pozostawiają wiele do życzenia. Oto kilka sprawdzonych rad, które pomogą Ci zadbać o kręgosłup.</p>
      <h2>1. Prawidłowa pozycja siedząca</h2>
      <p>Stopy powinny płasko stać na podłodze, kolana zgięte pod kątem 90°, a plecy wsparte o oparcie krzesła. Monitor na wysokości oczu, a przedramiona równolegle do podłogi.</p>
      <h2>2. Regularne przerwy</h2>
      <p>Co 30-45 minut wstań od biurka, rozciągnij się i zrób krótki spacer. Nawet 2-3 minuty aktywności mogą znacząco zmniejszyć napięcie w mięśniach.</p>
      <h2>3. Ćwiczenia wzmacniające</h2>
      <p>Regularne ćwiczenia na mięśnie głębokie tułowia i rozciąganie mięśni piersiowych to klucz do zdrowego kręgosłupa. Wykonuj je codziennie przez minimum 10 minut.</p>
      <h2>4. Odpowiedni sprzęt</h2>
      <p>Zainwestuj w ergonomiczne krzesło z regulacją wysokości i podparciem lędźwiowym. Rozważ również biurko z regulacją wysokości, które pozwala pracować na stojąco.</p>
    `,
  },
  "cwiczenia-na-bol-szyi": {
    post: {
      _id: "2",
      title: "5 ćwiczeń na ból szyi — rób je codziennie",
      slug: { current: "cwiczenia-na-bol-szyi" },
      excerpt: "Napięcie w szyi to plaga współczesności.",
      author: "Anna Nowak",
      publishedAt: "2025-11-28",
    },
    content: `
      <p>Ból szyi dotyka coraz większą liczbę osób, szczególnie tych pracujących przy komputerze. Poniżej przedstawiamy pięć prostych ćwiczeń, które wykonasz w zaledwie kilka minut.</p>
      <h2>1. Skłony głowy na boki</h2>
      <p>Delikatnie przechyl głowę w bok, starając się uchem dotknąć barku. Przytrzymaj 15-20 sekund. Powtórz na drugą stronę.</p>
      <h2>2. Rotacja szyi</h2>
      <p>Powoli obróć głowę w prawo, przytrzymaj, a następnie w lewo. Wykonaj 10 powtórzeń w każdą stronę.</p>
      <h2>3. Cofanie brody</h2>
      <p>Siedząc prosto, cofnij brodę do siebie tworząc „podwójny podbródek". Przytrzymaj 5 sekund. Powtórz 10 razy.</p>
      <h2>4. Unoszenie ramion</h2>
      <p>Unieś ramiona do uszu, przytrzymaj przez 5 sekund i puść. Powtórz 10 razy.</p>
      <h2>5. Rozciąganie mięśni piersiowych</h2>
      <p>Stań w drzwiach, oprzyj przedramiona na framugach i delikatnie pochyl się do przodu. Przytrzymaj 20-30 sekund.</p>
    `,
  },
  "kiedy-do-fizjoterapeuty": {
    post: {
      _id: "3",
      title: "Kiedy udać się do fizjoterapeuty?",
      slug: { current: "kiedy-do-fizjoterapeuty" },
      excerpt: "Wiele osób zwleka z wizytą u fizjoterapeuty.",
      author: "Jan Kowalski",
      publishedAt: "2025-11-10",
    },
    content: `
      <p>Wiele osób traktuje ból jako coś tymczasowego, co „samo przejdzie". Niestety, odwlekanie wizyty u fizjoterapeuty może prowadzić do pogorszenia stanu zdrowia. Oto sygnały, na które warto zwrócić uwagę.</p>
      <h2>Ból utrzymujący się dłużej niż tydzień</h2>
      <p>Jeśli ból nie ustępuje po kilku dniach odpoczynku, nie czekaj dłużej. Fizjoterapeuta pomoże zidentyfikować przyczynę i zaproponuje odpowiednie leczenie.</p>
      <h2>Ograniczenie zakresu ruchu</h2>
      <p>Trudności z obróceniem głowy, schyleniem się czy podnoszeniem ramion to jasny sygnał, że coś jest nie tak.</p>
      <h2>Ból po urazie</h2>
      <p>Każdy uraz sportowy czy wypadek powinien zostać skonsultowany z fizjoterapeutą, nawet jeśli początkowo ból wydaje się niewielki.</p>
      <h2>Nawracający dyskomfort</h2>
      <p>Jeśli ten sam ból wraca regularnie, warto poszukać jego przyczyny, a nie tylko łagodzić objawy lekami przeciwbólowymi.</p>
    `,
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  let post: Post | null = null;
  try {
    post = await client.fetch(postBySlugQuery, { slug });
  } catch {
    // fallback
  }

  if (!post && demoArticles[slug]) {
    post = demoArticles[slug].post;
  }

  return {
    title: post ? `${post.title} — FizjoJasio Blog` : "Artykuł — FizjoJasio Blog",
    description: post?.excerpt || "",
  };
}

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(postSlugsQuery);
    return slugs.map((slug: string) => ({ slug }));
  } catch {
    return Object.keys(demoArticles).map((slug) => ({ slug }));
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  let post: Post | null = null;
  let htmlContent: string | null = null;

  try {
    post = await client.fetch(postBySlugQuery, { slug });
  } catch {
    // fallback to demo
  }

  if (!post && demoArticles[slug]) {
    post = demoArticles[slug].post;
    htmlContent = demoArticles[slug].content;
  }

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Wszystkie artykuły
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <header className="mt-8">
            {post.publishedAt && (
              <time className="text-sm font-medium text-muted-foreground">
                {new Date(post.publishedAt).toLocaleDateString("pl-PL", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            {post.author && (
              <p className="mt-4 text-muted-foreground">
                Autor: <span className="font-medium text-foreground">{post.author}</span>
              </p>
            )}
            {post.excerpt && (
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground border-l-4 border-primary pl-4">
                {post.excerpt}
              </p>
            )}
          </header>
        </AnimatedSection>

        {/* Image placeholder */}
        <AnimatedSection delay={0.15}>
          <div className="mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="flex h-full items-center justify-center">
              <svg
                className="h-16 w-16 text-primary/25"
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
        </AnimatedSection>

        {/* Content */}
        <AnimatedSection delay={0.2}>
          {htmlContent ? (
            <div
              className="prose prose-lg mx-auto mt-10 max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          ) : post.body ? (
            <div className="prose prose-lg mx-auto mt-10 max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary">
              {/* For production, use @portabletext/react to render Sanity body */}
              <p className="text-muted-foreground">
                Ten artykuł wymaga renderera Portable Text. Zainstaluj @portabletext/react
                aby wyświetlić pełną treść.
              </p>
            </div>
          ) : null}
        </AnimatedSection>

        {/* Back link */}
        <AnimatedSection delay={0.25}>
          <div className="mt-16 border-t border-border pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Wróć do listy artykułów
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </article>
  );
}

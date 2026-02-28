import AnimatedSection from "./AnimatedSection";

const therapists = [
  {
    name: "Jan Kowalski",
    title: "Fizjoterapeuta, mgr",
    description:
      "Specjalizuje się w terapii manualnej i rehabilitacji sportowej. Absolwent AWF z ponad 10-letnim doświadczeniem klinicznym. Nieustannie podnosi kwalifikacje na kursach krajowych i międzynarodowych.",
    specialties: ["Terapia manualna", "Rehabilitacja sportowa", "Kinesiotaping"],
    image: null,
  },
  {
    name: "Anna Nowak",
    title: "Fizjoterapeutka, mgr",
    description:
      "Ekspertka w zakresie fizjoterapii ortopedycznej i neurologii. Pasjonatka holistycznego podejścia do pacjenta. Posiada certyfikaty z metod PNF, McKenzie i Mulligan.",
    specialties: ["Fizjoterapia ortopedyczna", "Neurologia", "Metoda PNF"],
    image: null,
  },
];

export default function Profiles() {
  return (
    <section id="o-nas" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="mb-2 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700">
            Nasz zespół
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Poznaj naszych specjalistów
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Doświadczenie, pasja i indywidualne podejście do każdego pacjenta — to
            nas wyróżnia.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {therapists.map((person, index) => (
            <AnimatedSection key={person.name} delay={index * 0.15}>
              <div className="group overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-lg">
                {/* Photo placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-50 to-primary-100">
                  <div className="flex h-full flex-col items-center justify-center">
                    <svg
                      className="h-20 w-20 text-primary/30"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <p className="mt-2 text-xs text-primary/40">Zdjęcie terapeuty</p>
                  </div>
                </div>

                <div className="p-6 lg:p-8">
                  <h3 className="text-xl font-bold text-foreground">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {person.title}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {person.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {person.specialties.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}



export default function Home() {
  return (
    <>
      {/* Grain Overlay */}
      <div className="fixed inset-0 bg-noise z-50 mix-blend-overlay pointer-events-none"></div>

      <style>{`
        .bg-noise {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E");
            pointer-events: none;
        }
        @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee {
            animation: marquee 20s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl mb-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-6 flex flex-col gap-md z-10">
            <div className="inline-block bg-white text-background font-label-lg px-3 py-1 neo-border border-background w-fit mb-sm">
              #NIEZMARNOWANYCZAS
            </div>
            <h1 className="font-display-lg text-display-lg leading-none md:text-[100px] text-white break-words">
              MUNDIAL? <br />
              <span className="text-primary-container">SZKODA CZASU</span> <br />
              NA OGLĄDANIE.
            </h1>
            <p className="font-body-lg text-body-lg text-secondary max-w-xl border-l-4 border-primary-container pl-md mt-sm">
              Podczas gdy oni oglądają 22 milionerów biegających za piłką, Ty budujesz prawdziwe wspomnienia. Wykorzystaj ten czas na produktywność, działanie i bycie z bliskimi.
            </p>
            <div className="mt-lg flex flex-wrap gap-md">
              <button className="bg-primary-container text-white font-headline-md px-xl py-md neo-border neo-shadow hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_#fff] transition-all flex items-center gap-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                ROZPOCZNIJ WYZWANIE
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 mt-xl lg:mt-0 relative">
            <div className="absolute -inset-4 bg-primary-container transform translate-x-4 translate-y-4 neo-border"></div>
            <img alt="Retro TV displaying a soccer ball and Polish flag graphics" className="w-full h-auto aspect-video object-cover neo-border relative z-10 filter contrast-125 grayscale-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN7QWJquZ6xmuoqlG3x9OrUPa1fYBJQKlD-fBKqQXjQo_2iRXLcNdP7h99Bfw5Tz1HZ91XdSUjbSChelS4WDj_983YqbR8KLe-n_TIR9MsRWGOSq2UnubXAtAf7ZAsAfAdBgc2OJhdyguNKQ0By_NOzX_sTpGubcVUm130udjOh7bTJp1cWMMpYdgDLKkvOGvl3u3OW3JdcCTLPDNTWpSeRqRx4AF08bZHYvJjbr-Y74qgNAeMxGTmXj-4iq-V1y2fcbehUn_IZh0" />
          </div>
        </div>
      </section>

      {/* Marquee Separator */}
      <div className="w-full bg-primary-container neo-border border-x-0 py-sm overflow-hidden whitespace-nowrap flex items-center mb-xl">
        <div className="animate-marquee flex gap-xl font-headline-md text-white">
          <span>ZAMIEŃ OGLĄDANIE NA DZIAŁANIE</span>
          <span className="material-symbols-outlined">star</span>
          <span>PRODUKTYWNOŚĆ</span>
          <span className="material-symbols-outlined">star</span>
          <span>TRWAŁE WSPOMNIENIA</span>
          <span className="material-symbols-outlined">star</span>
          <span>ZAMIEŃ OGLĄDANIE NA DZIAŁANIE</span>
          <span className="material-symbols-outlined">star</span>
          <span>PRODUKTYWNOŚĆ</span>
        </div>
      </div>

      {/* How it works (Bento Grid) */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl mb-xl">
        <div className="flex items-center gap-md mb-lg">
          <span className="material-symbols-outlined text-primary-container text-headline-lg">military_tech</span>
          <h2 className="font-headline-lg text-headline-lg md:text-[64px] text-white border-b-4 border-primary-container pb-sm inline-block">
            JAK ZOSTAĆ <span className="text-primary-container">MISTRZEM ŻYCIA</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Step 1 */}
          <div className="neo-card-bg p-lg neo-border flex flex-col gap-md relative group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 bg-primary-container text-white font-headline-md px-md py-sm neo-border border-t-0 border-r-0">01</div>
            <span className="material-symbols-outlined text-[64px] text-white group-hover:text-primary-container transition-colors">casino</span>
            <h3 className="font-headline-md text-headline-md text-white mt-auto">LOSUJ</h3>
            <p className="font-body-md text-body-md text-secondary border-t-2 border-white pt-sm">
              Zakręć kołem i wylosuj swoje zadanie na najbliższe 90 minut. Od sprzątania po naukę nowych umiejętności.
            </p>
          </div>
          {/* Step 2 */}
          <div className="bg-primary-container p-lg neo-border flex flex-col gap-md relative group hover:-translate-y-2 transition-transform duration-300 transform md:translate-y-4">
            <div className="absolute top-0 right-0 bg-white text-background font-headline-md px-md py-sm neo-border border-t-0 border-r-0">02</div>
            <span className="material-symbols-outlined text-[64px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            <h3 className="font-headline-md text-headline-md text-white mt-auto">RÓB</h3>
            <p className="font-body-md text-body-md text-white border-t-2 border-white pt-sm font-bold">
              Zamiast patrzeć w ekran, bierz się do roboty. Zegar tyka. Pokaż, że potrafisz wykorzystać ten czas lepiej.
            </p>
          </div>
          {/* Step 3 */}
          <div className="neo-card-bg p-lg neo-border flex flex-col gap-md relative group hover:-translate-y-2 transition-transform duration-300 md:translate-y-8">
            <div className="absolute top-0 right-0 bg-primary-container text-white font-headline-md px-md py-sm neo-border border-t-0 border-r-0">03</div>
            <span className="material-symbols-outlined text-[64px] text-white group-hover:text-primary-container transition-colors">emoji_events</span>
            <h3 className="font-headline-md text-headline-md text-white mt-auto">WYGRYWAJ</h3>
            <p className="font-body-md text-body-md text-secondary border-t-2 border-white pt-sm">
              Zdobywaj punkty, pnij się w tabeli i buduj poczucie własnej wartości. Twój czas, Twoje zwycięstwo.
            </p>
          </div>
        </div>
      </section>

      {/* Gratitude Corner (Full Width Banner) */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl mb-xl">
        <div className="neo-card-bg neo-border border-primary-container p-lg md:p-xl flex flex-col md:flex-row items-center justify-between gap-lg relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #dc143c 0, #dc143c 2px, transparent 2px, transparent 8px)' }}></div>
          <div className="relative z-10 flex-1">
            <h2 className="font-display-lg text-[48px] md:text-[80px] text-white leading-none mb-md">
              DOCEŃ TO,<br />CO <span className="text-primary-container">POLSKIE</span>.
            </h2>
            <p className="font-body-lg text-secondary max-w-lg">
              Nie potrzebujemy zagranicznych stadionów, by poczuć dumę. Prawdziwe zwycięstwa odnosimy w naszych domach, budując relacje i pracując nad sobą.
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-md items-center justify-center bg-background neo-border p-lg transform rotate-2">
            <span className="material-symbols-outlined text-[80px] text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
            <div className="font-headline-md text-white text-center">
              <span className="text-primary-container block text-[48px]">100%</span>
              DOCENIANIA
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

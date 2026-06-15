import { useState } from 'react';

export default function DrawChallenge() {
  const [challenge, setChallenge] = useState('KLIKNIJ ABY WYLOSOWAĆ WYZWANIE');

  const handleDraw = () => {
    setChallenge('UPORZĄDKUJ SWOJE BIURKO I ZDJĘCIA (90 MIN)');
  };

  return (
    <>
      <style>{`
        .noise-bg {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
            opacity: 0.05;
            mix-blend-mode: overlay;
        }
      `}</style>
      <div className="absolute inset-0 noise-bg pointer-events-none z-0"></div>
      
      {/* Hero Header */}
      <header className="text-center mb-xl max-w-4xl w-full mx-auto relative z-10">
        <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg uppercase text-on-background mb-sm leading-none">
          LOTERIA WYZWAŃ:<br />WYBIERZ SWÓJ MECZ O ŻYCIE
        </h1>
        <p className="font-body-lg text-body-lg text-primary-fixed-dim border-b-4 border-primary-container inline-block pb-1 uppercase tracking-widest font-bold">
          Niezmarnowany czas to Twój największy triumf
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter w-full max-w-7xl mx-auto relative z-10">
        {/* Left Sidebar: Filters */}
        <aside className="col-span-1 lg:col-span-3 flex flex-col gap-lg">
          <div className="bg-[#1a1a1a] p-md neo-border flex flex-col gap-md h-full">
            <h2 className="font-headline-md text-headline-md text-on-background uppercase border-b-2 border-primary-container pb-2 mb-2">FILTRY</h2>
            
            <div className="flex flex-col gap-sm">
              <h3 className="font-label-lg text-label-lg text-on-surface-variant uppercase tracking-widest">LOKACJA</h3>
              <div className="flex flex-wrap gap-xs">
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Miasto</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Wieś</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase bg-on-background text-background font-bold neo-shadow-red">Dom</button>
              </div>
            </div>

            <div className="flex flex-col gap-sm mt-md">
              <h3 className="font-label-lg text-label-lg text-on-surface-variant uppercase tracking-widest">KATEGORIA</h3>
              <div className="flex flex-wrap gap-xs">
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Ruch</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase bg-on-background text-background font-bold neo-shadow-red">Kreatywne</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Społeczne</button>
              </div>
            </div>

            <div className="flex flex-col gap-sm mt-md">
              <h3 className="font-label-lg text-label-lg text-on-surface-variant uppercase tracking-widest">POZIOM</h3>
              <div className="flex flex-wrap gap-xs">
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Leniwy</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase bg-on-background text-background font-bold neo-shadow-red">Średni</button>
                <button className="px-sm py-xs border-2 border-on-background text-label-sm font-label-sm uppercase hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-colors">Hardcore</button>
              </div>
            </div>
          </div>
        </aside>

        {/* Center: Interactive Lottery Card */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center">
          <div className="bg-[#1a1a1a] w-full neo-border-red neo-shadow p-lg md:p-xl relative overflow-hidden group">
            {/* Decorative Icon bg */}
            <div className="absolute -right-16 -top-16 opacity-10 pointer-events-none">
              <img alt="" className="w-64 h-64 grayscale contrast-200" src="https://lh3.googleusercontent.com/aida/AP1WRLvuoKs6BjlPEdowsoj2iO-4U-HCxXDYmfa1ppFtnQtBRO2g6k1QTRpQmWs_OXYBbuVtyGpscJCFRE2-UZPYxDJwe9rGI5tDKDJNr-QJyggiMhxYntgnfCKEaZ320fysMlFkmpCwQxw-JuAWFhDhkxcqljll0zl-17g9e7wBtdx6BrXi1X0TpmJsor7r7CeZcS6ROFo9v72WvKVXgmEVm_qMY9agnvlnqpNrqvoRhozzLujRRTgcVTSrJU4" />
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center gap-md">
              <span className="bg-primary-container text-on-primary-container font-label-sm text-label-sm uppercase px-sm py-xs border-2 border-on-primary-container self-center">WYLOSOWANE WYZWANIE</span>
              
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background uppercase leading-tight mt-sm">
                MISJA: AMBASADOR LOKALNEJ HISTORII
              </h2>
              
              <div className="bg-surface-container-high border-l-4 border-primary-container p-md text-left w-full mt-sm">
                <p className="font-body-md text-body-md text-on-surface">
                  {challenge === 'KLIKNIJ ABY WYLOSOWAĆ WYZWANIE' ? 'Wylosuj wyzwanie, by poznać swoją misję na najbliższe 90 minut.' : 'Znajdź najbliższy pomnik lub tablicę pamiątkową, o której nic nie wiesz. Przeczytaj napis, zrób zdjęcie i dowiedz się kim był bohater. Poświęć mu 90 minut refleksji.'}
                </p>
              </div>
              
              <div className="flex items-center gap-sm mt-md bg-surface p-sm border-2 border-on-surface-variant w-full justify-center">
                <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                <span className="font-label-lg text-label-lg text-on-background uppercase">NAGRODA: Odznaka Strażnika Pamięci</span>
              </div>
              
              <button onClick={handleDraw} className="mt-lg w-full bg-primary-container text-on-primary-container font-headline-md text-headline-md uppercase py-sm px-lg neo-border hover:bg-inverse-primary active:translate-y-1 active:translate-x-1 transition-all flex items-center justify-center gap-sm neo-shadow">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>casino</span>
                {challenge === 'KLIKNIJ ABY WYLOSOWAĆ WYZWANIE' ? 'LOSUJ WYZWANIE' : 'LOSUJ PONOWNIE'}
              </button>
              
              <button className="mt-sm w-full bg-transparent text-on-background font-label-lg text-label-lg uppercase py-sm px-lg border-2 border-on-background hover:bg-on-background hover:text-background transition-colors">
                AKCEPTUJĘ WYZWANIE
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Motivational */}
        <aside className="col-span-1 lg:col-span-3 flex flex-col gap-lg">
          <div className="bg-primary-container text-on-primary-container p-md neo-border-red neo-shadow h-full flex flex-col">
            <h2 className="font-headline-md text-headline-md uppercase border-b-2 border-on-primary-container pb-2 mb-md flex items-center gap-sm">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              DLACZEGO WARTO?
            </h2>
            
            <ul className="flex flex-col gap-md">
              <li className="flex items-start gap-sm group">
                <span className="material-symbols-outlined mt-1 text-on-primary-container group-hover:scale-125 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                <div>
                  <h4 className="font-label-lg text-label-lg uppercase mb-xs">Trwałe wspomnienia</h4>
                  <p className="font-body-sm text-sm opacity-90">Buduj kapitał doświadczeń, którego nikt Ci nie odbierze.</p>
                </div>
              </li>
              <li className="w-full h-[2px] bg-on-primary-container opacity-30"></li>
              <li className="flex items-start gap-sm group">
                <span className="material-symbols-outlined mt-1 text-on-primary-container group-hover:scale-125 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                <div>
                  <h4 className="font-label-lg text-label-lg uppercase mb-xs">Nauka doceniania</h4>
                  <p className="font-body-sm text-sm opacity-90">Zauważaj bohaterstwo w codzienności i lokalnym otoczeniu.</p>
                </div>
              </li>
              <li className="w-full h-[2px] bg-on-primary-container opacity-30"></li>
              <li className="flex items-start gap-sm group">
                <span className="material-symbols-outlined mt-1 text-on-primary-container group-hover:scale-125 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                <div>
                  <h4 className="font-label-lg text-label-lg uppercase mb-xs">Realna zmiana</h4>
                  <p className="font-body-sm text-sm opacity-90">Każde 90 minut to krok do lepszej wersji siebie i społeczności.</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-auto pt-lg text-center">
              <img alt="" className="w-24 h-24 mx-auto mb-sm opacity-80 mix-blend-luminosity" src="https://lh3.googleusercontent.com/aida/AP1WRLssE2TUjARqRgCwg9PgO4pNRSwix6c5SZ8F0gFxS4PFfUkUk4Amn39iG3lem5Q3N7InG_TtbhE-R01cIJXYRohNUjaClj-gTKsAJ4sBfEAsPi7e9Aw8DXoQrjMPA5L6dtJNXeMwcPYdAe3CT0xlBe5XLazNQI97k307McNsPxSxBUWRqf6uOPmkxF4Js7tXxa6-78c6IbCqjD7vNGcIZmmGTqBnVa03PMobOunnx4PIBqchyYTFPdv-5j4" />
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

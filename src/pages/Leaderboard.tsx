

export default function Leaderboard() {
  return (
    <>
      {/* Background Trophy Element */}
      <div className="absolute right-0 top-20 opacity-20 pointer-events-none z-0 transform translate-x-1/4 scale-150">
        <img alt="" className="w-full h-full object-cover mix-blend-screen grayscale" src="https://lh3.googleusercontent.com/aida/AP1WRLssE2TUjARqRgCwg9PgO4pNRSwix6c5SZ8F0gFxS4PFfUkUk4Amn39iG3lem5Q3N7InG_TtbhE-R01cIJXYRohNUjaClj-gTKsAJ4sBfEAsPi7e9Aw8DXoQrjMPA5L6dtJNXeMwcPYdAe3CT0xlBe5XLazNQI97k307McNsPxSxBUWRqf6uOPmkxF4Js7tXxa6-78c6IbCqjD7vNGcIZmmGTqBnVa03PMobOunnx4PIBqchyYTFPdv-5j4" />
      </div>
      
      {/* Header */}
      <header className="z-10 relative">
        <h1 className="font-display-lg text-display-lg uppercase text-primary-container drop-shadow-[4px_4px_0_#fff]">LOKALNI BOHATEROWIE</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm max-w-2xl">
          Oto ci, którzy udowodnili, że czas to nie pieniądz, a dobro narodowe. Zobacz, kto najefektywniej nie zmarnował 90 minut.
        </p>
      </header>

      {/* Stats Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter z-10 relative">
        {/* Stat Card 1 */}
        <div className="neo-card-bg neo-border p-lg flex flex-col gap-sm relative group overflow-hidden hover:bg-primary-container transition-colors duration-300">
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>timer</span>
          </div>
          <h3 className="font-headline-md text-headline-md uppercase text-on-surface border-b-4 border-primary-container pb-xs w-fit group-hover:border-white">ŁĄCZNIE NIEZMARNOWANO</h3>
          <div className="font-display-lg text-display-lg text-primary mt-auto group-hover:text-white">14,292 <span className="text-headline-md">H</span></div>
        </div>
        
        {/* Stat Card 2 */}
        <div className="neo-card-bg neo-border p-lg flex flex-col gap-sm relative group overflow-hidden hover:bg-primary-container transition-colors duration-300">
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>workspace_premium</span>
          </div>
          <h3 className="font-headline-md text-headline-md uppercase text-on-surface border-b-4 border-primary-container pb-xs w-fit group-hover:border-white">WYDANYCH DYPLOMÓW</h3>
          <div className="font-display-lg text-display-lg text-primary mt-auto group-hover:text-white">3,421</div>
        </div>
        
        {/* Stat Card 3 */}
        <div className="neo-card-bg neo-border p-lg flex flex-col gap-sm relative group overflow-hidden hover:bg-primary-container transition-colors duration-300">
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>public</span>
          </div>
          <h3 className="font-headline-md text-headline-md uppercase text-on-surface border-b-4 border-primary-container pb-xs w-fit group-hover:border-white">NAJAKTYWNIEJSZY REGION</h3>
          <div className="font-display-lg text-headline-lg text-primary mt-auto group-hover:text-white break-all">MAZOWSZE</div>
        </div>
      </section>

      {/* Leaderboard Table */}
      <section className="z-10 relative bg-[#1a1a1a] neo-border p-md md:p-lg flex flex-col gap-md">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[100px_1fr_1fr_150px] gap-md items-center border-b-4 border-on-surface pb-sm px-sm">
          <div className="font-label-lg text-label-lg uppercase text-on-surface-variant">POZYCJA</div>
          <div className="font-label-lg text-label-lg uppercase text-on-surface-variant">BOHATER</div>
          <div className="font-label-lg text-label-lg uppercase text-on-surface-variant">STOPIEŃ</div>
          <div className="font-label-lg text-label-lg uppercase text-on-surface-variant text-right">PUNKTY</div>
        </div>
        
        {/* Rows */}
        <div className="flex flex-col gap-sm">
          {/* Rank 1 */}
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[100px_1fr_1fr_150px] gap-md items-center p-sm border-b-2 border-white/20 hover:bg-primary-container hover:text-white transition-colors group cursor-pointer">
            <div className="bg-primary-container text-white font-headline-md text-headline-md w-12 h-12 flex items-center justify-center neo-border">1</div>
            <div className="font-headline-md text-headline-md uppercase group-hover:text-white truncate">JAN KOWALSKI</div>
            <div className="hidden md:block font-body-lg text-body-lg text-on-surface-variant group-hover:text-white/80">PRZODOWNIK PRACY</div>
            <div className="font-headline-md text-headline-md text-primary group-hover:text-white text-right md:text-right">15,420</div>
            <div className="col-span-2 md:hidden font-body-md text-body-md text-on-surface-variant group-hover:text-white/80 pt-xs">PRZODOWNIK PRACY</div>
          </div>
          
          {/* Rank 2 */}
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[100px_1fr_1fr_150px] gap-md items-center p-sm border-b-2 border-white/20 hover:bg-primary-container hover:text-white transition-colors group cursor-pointer">
            <div className="bg-[#1a1a1a] text-white font-headline-md text-headline-md w-12 h-12 flex items-center justify-center neo-border group-hover:border-white">2</div>
            <div className="font-headline-md text-headline-md uppercase group-hover:text-white truncate">ANNA NOWAK</div>
            <div className="hidden md:block font-body-lg text-body-lg text-on-surface-variant group-hover:text-white/80">KAPITAN CZASU</div>
            <div className="font-headline-md text-headline-md text-primary group-hover:text-white text-right md:text-right">14,890</div>
            <div className="col-span-2 md:hidden font-body-md text-body-md text-on-surface-variant group-hover:text-white/80 pt-xs">KAPITAN CZASU</div>
          </div>
          
          {/* Rank 3 */}
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[100px_1fr_1fr_150px] gap-md items-center p-sm border-b-2 border-white/20 hover:bg-primary-container hover:text-white transition-colors group cursor-pointer">
            <div className="bg-[#1a1a1a] text-white font-headline-md text-headline-md w-12 h-12 flex items-center justify-center neo-border group-hover:border-white">3</div>
            <div className="font-headline-md text-headline-md uppercase group-hover:text-white truncate">PIOTR WIŚNIEWSKI</div>
            <div className="hidden md:block font-body-lg text-body-lg text-on-surface-variant group-hover:text-white/80">MISTRZ EFEKTYWNOŚCI</div>
            <div className="font-headline-md text-headline-md text-primary group-hover:text-white text-right md:text-right">13,200</div>
            <div className="col-span-2 md:hidden font-body-md text-body-md text-on-surface-variant group-hover:text-white/80 pt-xs">MISTRZ EFEKTYWNOŚCI</div>
          </div>
          
          {/* Rank 4 */}
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[100px_1fr_1fr_150px] gap-md items-center p-sm border-b-2 border-white/20 hover:bg-primary-container hover:text-white transition-colors group cursor-pointer opacity-80">
            <div className="text-on-surface-variant font-headline-md text-headline-md w-12 h-12 flex items-center justify-center group-hover:text-white">4</div>
            <div className="font-headline-md text-headline-md uppercase group-hover:text-white truncate">MARIA DĄBROWSKA</div>
            <div className="hidden md:block font-body-lg text-body-lg text-on-surface-variant group-hover:text-white/80">WETERAN KANAPY</div>
            <div className="font-headline-md text-headline-md text-primary group-hover:text-white text-right md:text-right">12,550</div>
            <div className="col-span-2 md:hidden font-body-md text-body-md text-on-surface-variant group-hover:text-white/80 pt-xs">WETERAN KANAPY</div>
          </div>
          
          {/* Rank 5 */}
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[100px_1fr_1fr_150px] gap-md items-center p-sm border-b-2 border-white/20 hover:bg-primary-container hover:text-white transition-colors group cursor-pointer opacity-80">
            <div className="text-on-surface-variant font-headline-md text-headline-md w-12 h-12 flex items-center justify-center group-hover:text-white">5</div>
            <div className="font-headline-md text-headline-md uppercase group-hover:text-white truncate">TOMASZ LEWANDOWSKI</div>
            <div className="hidden md:block font-body-lg text-body-lg text-on-surface-variant group-hover:text-white/80">OBROŃCA TYTUŁU</div>
            <div className="font-headline-md text-headline-md text-primary group-hover:text-white text-right md:text-right">11,800</div>
            <div className="col-span-2 md:hidden font-body-md text-body-md text-on-surface-variant group-hover:text-white/80 pt-xs">OBROŃCA TYTUŁU</div>
          </div>
        </div>
        
        <button className="mt-md font-label-lg text-label-lg uppercase text-primary hover:text-white transition-colors self-center flex items-center gap-xs">
          POKAŻ WIĘCEJ WYNIKÓW
          <span className="material-symbols-outlined">expand_more</span>
        </button>
      </section>
      
      {/* CTA Section */}
      <section className="z-10 relative flex justify-center mt-xl mb-lg">
        <button className="bg-primary-container text-white font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase px-xl py-md neo-border neo-shadow hover:bg-primary hover:text-on-primary active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-100 flex items-center gap-md">
          DOŁĄCZ DO WYŚCIGU O CZAS
          <span className="material-symbols-outlined" style={{ fontSize: '40px', fontWeight: 700 }}>arrow_forward</span>
        </button>
      </section>
    </>
  );
}

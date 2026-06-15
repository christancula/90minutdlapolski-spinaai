

export default function SubmitChallenge() {
  return (
    <>
      <header className="z-10 relative mb-xl">
        <h1 className="font-display-lg text-display-lg uppercase text-primary-container drop-shadow-[4px_4px_0_#fff]">ZGŁOŚ WYZWANIE</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm max-w-2xl">
          Masz pomysł na nowe wyzwanie, które uratuje 90 minut życia innych? Prześlij nam swoją propozycję i dołącz do galerii chwały.
        </p>
      </header>

      <section className="z-10 relative bg-[#1a1a1a] neo-border p-md md:p-xl flex flex-col gap-lg max-w-3xl">
        <form className="flex flex-col gap-md">
          <div className="flex flex-col gap-sm">
            <label className="font-label-lg text-label-lg uppercase text-on-surface">Tytuł wyzwania</label>
            <input type="text" className="bg-surface-container-lowest neo-border p-sm text-white focus:outline-none focus:border-primary-container" placeholder="Np. Uporządkuj biurko" />
          </div>
          
          <div className="flex flex-col gap-sm">
            <label className="font-label-lg text-label-lg uppercase text-on-surface">Kategoria</label>
            <select className="bg-surface-container-lowest neo-border p-sm text-white focus:outline-none focus:border-primary-container">
              <option>Ruch</option>
              <option>Kreatywne</option>
              <option>Społeczne</option>
            </select>
          </div>
          
          <div className="flex flex-col gap-sm">
            <label className="font-label-lg text-label-lg uppercase text-on-surface">Opis zadania</label>
            <textarea rows={4} className="bg-surface-container-lowest neo-border p-sm text-white focus:outline-none focus:border-primary-container" placeholder="Opisz dokładnie, co należy zrobić przez 90 minut..."></textarea>
          </div>
          
          <button type="button" className="mt-md bg-primary-container text-white font-headline-md text-headline-md uppercase py-sm px-lg neo-border hover:bg-inverse-primary active:translate-y-1 active:translate-x-1 transition-all flex items-center justify-center gap-sm neo-shadow">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
            WYŚLIJ PROPOZYCJĘ
          </button>
        </form>
      </section>
    </>
  );
}

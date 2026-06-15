import { Link, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  const getLinkClass = (path: string) => {
    const baseClass = "font-headline-md text-headline-md uppercase hover:bg-primary hover:text-on-primary transition-colors duration-100 cursor-pointer active:translate-x-1 active:translate-y-1 px-sm";
    if (location.pathname === path) {
      return `${baseClass} text-primary dark:text-primary border-b-4 border-primary pb-1`;
    }
    return `${baseClass} text-on-surface dark:text-on-surface`;
  };

  return (
    <div className="min-h-screen flex flex-col font-body-md">
      {/* TopNavBar */}
      <nav className="bg-background dark:bg-background border-b-4 border-on-surface dark:border-on-surface w-full top-0 left-0 z-50 flex justify-between items-center px-margin-desktop py-md max-w-full">
        <Link to="/" className="font-headline-lg text-headline-lg text-primary dark:text-primary tracking-tighter cursor-pointer active:translate-x-1 active:translate-y-1">
          90 MINUT DLA POLSKI
        </Link>
        <div className="hidden md:flex gap-lg items-center">
          <Link className={getLinkClass('/')} to="/">STRZELNICA</Link>
          <Link className={getLinkClass('/wylosuj')} to="/wylosuj">WYZWANIA</Link>
          <Link className={getLinkClass('/tabela')} to="/tabela">LIDERZY</Link>
          <Link className={getLinkClass('/zglos')} to="/zglos">GALERIA (ZGŁOŚ)</Link>
        </div>
        <button className="hidden md:block font-label-lg text-label-lg uppercase bg-primary-container text-on-primary-container neo-border hover:bg-primary transition-colors duration-100 cursor-pointer active:translate-x-1 active:translate-y-1 px-lg py-sm neo-shadow-red">
          ZALOGUJ
        </button>
        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden text-primary">
          <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>menu</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col px-margin-mobile md:px-margin-desktop py-xl gap-xl relative overflow-hidden">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t-4 border-on-surface dark:border-on-surface w-full bottom-0 flex flex-col md:flex-row justify-between items-center px-margin-desktop py-xl gap-md mt-auto">
        <div className="font-headline-md text-headline-md text-on-surface uppercase">
          90 MINUT DLA POLSKI
        </div>
        <div className="flex flex-wrap justify-center gap-lg">
          <a className="font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors" href="#">REGULAMIN</a>
          <a className="font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors" href="#">POLITYKA PRYWATNOŚCI</a>
          <a className="font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors" href="#">KONTAKT</a>
        </div>
        <div className="font-label-sm text-label-sm uppercase text-on-surface-variant text-center md:text-right max-w-xs">
          © 2024 DEPARTAMENT SPORTU. WSZELKIE PRAWA ZASTRZEŻONE.
        </div>
      </footer>
    </div>
  );
}

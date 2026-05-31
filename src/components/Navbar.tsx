import { useSelector } from 'react-redux';
import type { RootState } from '../store';

function Navbar() {
  const amount = useSelector((state: RootState) => state.cart.amount);

  return (
    <header className="fixed left-0 top-0 z-10 w-full bg-slate-800 text-white">
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 sm:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">Ohtani Ahn</h1>
        <div className="flex items-center gap-3 text-3xl font-bold">
          <svg
            aria-hidden="true"
            className="h-9 w-9"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2Zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2ZM7.16 14.26c-.75 0-1.41-.41-1.75-1.03L2.05 7H1V4h3l3.6 7h7.02l3.25-5.25 2.55 1.58-3.25 5.25c-.55.9-1.52 1.44-2.58 1.44H7.16Z" />
          </svg>
          <span>{amount}</span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

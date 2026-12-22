
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const savedCount = useSelector((state: any) => state.collection.items.length);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 transition hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#146EF5] text-white">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <span>MediaSearch</span>
        </NavLink>

        {/* Navigation Links */}
        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
              }`
            }
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z" />
            </svg>
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/collection"
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-[#146EF5] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950'
              }`
            }
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span>Collection</span>
            {savedCount > 0 && (
              <span className="ml-1 rounded-full bg-slate-900/10 px-1.5 py-0.5 text-xs font-semibold">
                {savedCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
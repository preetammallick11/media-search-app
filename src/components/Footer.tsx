import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-800">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Column: Links & "Ask AI about us" */}
          <div className="space-y-12 lg:col-span-5">
            {/* Navigation Links */}
            <ul className="space-y-3.5 text-base font-medium text-slate-700">
              <li>
                <NavLink to="/" className="transition hover:text-blue-600">
                  Explore Media
                </NavLink>
              </li>
              <li>
                <NavLink to="/collection" className="inline-flex items-center gap-2 transition hover:text-blue-600">
                  <span>My Collection</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    Saved
                  </span>
                </NavLink>
              </li>
              <li>
                <a href="#photos" className="inline-flex items-center gap-2 transition hover:text-blue-600">
                  <span>Photos &amp; Videos</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    Labs
                  </span>
                </a>
              </li>
              <li>
                <a href="#accessibility" className="transition hover:text-blue-600">
                  Accessibility
                </a>
              </li>
              <li>
                <a href="#ai" className="transition hover:text-blue-600">
                  AI Search
                </a>
              </li>
            </ul>

            {/* Ask AI about us */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Ask AI about us
              </h3>
              <div className="flex items-center gap-4 text-slate-600">
                {/* ChatGPT-style Icon */}
                <button
                  type="button"
                  aria-label="Ask ChatGPT"
                  className="transition hover:text-slate-950"
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3a4.5 4.5 0 00-4.24 3A4.5 4.5 0 004.5 11.5a4.5 4.5 0 001.5 3.35A4.5 4.5 0 009.75 21a4.5 4.5 0 004.24-3A4.5 4.5 0 0019.5 12.5a4.5 4.5 0 00-1.5-3.35A4.5 4.5 0 0014.25 3H12z"
                    />
                  </svg>
                </button>

                {/* Spark / Starburst Icon */}
                <button
                  type="button"
                  aria-label="Ask AI Assistant"
                  className="transition hover:text-slate-950"
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
                  </svg>
                </button>

                {/* Grok-style Slash Circle Icon */}
                <button
                  type="button"
                  aria-label="Ask Grok"
                  className="transition hover:text-slate-950"
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <circle cx="12" cy="12" r="7" />
                    <path strokeLinecap="round" d="M4 20L20 4" />
                  </svg>
                </button>

                {/* Perplexity-style Geometric Icon */}
                <button
                  type="button"
                  aria-label="Ask Perplexity"
                  className="transition hover:text-slate-950"
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinejoin="round" d="M12 3v18M5 7l7 5 7-5M5 17l7-5 7 5M5 7v10M19 7v10" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Large Blue Brand Mark */}
          <div className="flex justify-start lg:col-span-7 lg:justify-end">
            <svg
              viewBox="0 0 420 280"
              className="w-full max-w-md text-[#146EF5] sm:max-w-lg lg:max-w-xl"
              fill="currentColor"
              aria-hidden="true"
            >
              {/* Stylized bold geometric "M" / Wave mark */}
              <path d="M0 0h95v105L168 0h95l-73 105V0h95v105L358 0h62L295 280h-90l45-115-82 115H78l48-115L0 280V0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Bar (Language switcher removed) */}
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          {/* Social Icons */}
          <div className="flex items-center gap-5 text-slate-600">
            <a href="#youtube" aria-label="YouTube" className="transition hover:text-slate-950">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>

            <a href="#x" aria-label="X" className="transition hover:text-slate-950">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a href="#facebook" aria-label="Facebook" className="transition hover:text-slate-950">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0022 12z" />
              </svg>
            </a>

            <a href="#linkedin" aria-label="LinkedIn" className="transition hover:text-slate-950">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-9.5 6.5H7V18h2.5V9.5zM8.25 6.25a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM18 13.2c0-2.4-1.3-3.7-3.1-3.7-1.4 0-2 .8-2.4 1.3V9.5H10V18h2.5v-4.6c0-1.2.5-2 1.6-2 1 0 1.4.8 1.4 2V18H18v-4.8z" />
              </svg>
            </a>

            <a href="#instagram" aria-label="Instagram" className="transition hover:text-slate-950">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} MediaSearch. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
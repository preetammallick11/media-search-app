import { useState, type SyntheticEvent } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) return;
    dispatch(setQuery(trimmed));
  };

  const handleClear = () => {
    setSearchText("");
    dispatch(setQuery(""));
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-4 pt-8 sm:px-6 lg:px-8">
      <form
        onSubmit={submitHandler}
        className="mx-auto flex w-full max-w-2xl items-center rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm transition focus-within:border-[#146EF5] focus-within:ring-4 focus-within:ring-[#146EF5]/10"
      >
        {/* Search Icon */}
        <div className="pointer-events-none pl-3 pr-2 text-slate-400">
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Input */}
        <input
          type="text"
          placeholder="Search photos, videos, or GIFs..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          required
          className="w-full bg-transparent py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none sm:text-base"
        />

        {/* Clear Button (shows only when there is text) */}
        {searchText && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="mr-1.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-[#146EF5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBar;

/*import { useState, type SyntheticEvent } from "react"
import { useDispatch } from "react-redux"
import { setQuery } from "../redux/features/searchSlice"

const SearchBar = () => {

    const [searchText, setSearchText] = useState('')

    const dispatch = useDispatch()



    const submitHandler = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        dispatch(setQuery(searchText))
    }

    return (
        <div>
            <form onSubmit={(e) => submitHandler(e)}>
                <input type="text" placeholder="Type here..." value={searchText} onChange={(e) => {setSearchText(e.target.value)}} required />
                <button>Search</button>
            </form>
        </div>
    )
}

export default SearchBar*/
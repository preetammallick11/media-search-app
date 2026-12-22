import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import CollectionCard from "../components/CollectionCard";
import {
  clearCollection,
  showSuccessToast,
} from "../redux/features/collectionSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import type { MediaItem } from "../types/media";

type FilterType = "all" | "photo" | "video" | "gif";

const ITEMS_PER_PAGE = 20;

const getPageNumbers = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 4, "...", total];
  }
  if (current >= total - 2) {
    return [1, "...", total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
};

const CollectionPage = () => {
  const dispatch = useAppDispatch();
  const collection = useAppSelector(
    (state) => state.collection.items
  ) as MediaItem[];

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [page, setPage] = useState<number>(1);

  // Live counts for each filter button
  const counts = useMemo(
    () => ({
      all: collection.length,
      photo: collection.filter((item) => item.type === "photo").length,
      video: collection.filter((item) => item.type === "video").length,
      gif: collection.filter((item) => item.type === "gif").length,
    }),
    [collection]
  );

  // Filtered items based on active filter
  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return collection;
    return collection.filter((item) => item.type === activeFilter);
  }, [collection, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));

  // Keep current page valid if items are deleted
  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const paginatedItems = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredItems, page]);

  const startItem =
    filteredItems.length === 0 ? 0 : (page - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(page * ITEMS_PER_PAGE, filteredItems.length);

  const removeAll = async () => {
    const result = await Swal.fire({
      title: "Remove all saved media?",
      text: `This will permanently delete all ${collection.length} ${
        collection.length === 1 ? "item" : "items"
      } from your collection.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, remove all",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    dispatch(clearCollection());
    setActiveFilter("all");
    setPage(1);
    dispatch(showSuccessToast("All media removed from your collection"));
  };

  const filterButtons: { id: FilterType; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "photo", label: "Photos", count: counts.photo },
    { id: "video", label: "Videos", count: counts.video },
    { id: "gif", label: "GIFs", count: counts.gif },
  ];

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Collection
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {collection.length} {collection.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {collection.length > 0 && (
          <button
            type="button"
            onClick={removeAll}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 shadow-sm transition hover:border-red-300 hover:bg-red-50 active:scale-[0.98]"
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V5a1 1 0 011-1h4a1 1 0 011 1v2"
              />
            </svg>
            <span>Remove All</span>
          </button>
        )}
      </div>

      {collection.length > 0 ? (
        <>
          {/* Filter Buttons & Range Counter */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter collection by media type"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 shadow-sm"
            >
              {filterButtons.map((btn) => {
                const isActive = activeFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(btn.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                      isActive
                        ? "bg-[#146EF5] text-white shadow-sm shadow-[#146EF5]/25"
                        : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                    }`}
                  >
                    <span>{btn.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-200/80 text-slate-600"
                      }`}
                    >
                      {btn.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredItems.length > 0 && (
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {startItem}–{endItem}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {filteredItems.length}
                </span>
              </p>
            )}
          </div>

          {/* Filtered Grid or Empty Filter State */}
          {paginatedItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {paginatedItems.map((item) => (
                  <CollectionCard key={`${item.type}-${item.id}`} item={item} />
                ))}
              </div>

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {startItem}–{endItem}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-900">
                      {filteredItems.length}
                    </span>
                  </p>

                  <nav
                    aria-label="Collection pagination"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Prev
                    </button>

                    {pageNumbers.map((num, idx) =>
                      num === "..." ? (
                        <span
                          key={`ellipsis-${idx}`}
                          className="px-2 text-sm text-slate-400"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handlePageChange(num)}
                          aria-current={page === num ? "page" : undefined}
                          className={`min-w-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                            page === num
                              ? "bg-[#146EF5] text-white shadow-sm"
                              : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {num}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === totalPages}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              )}
            </>
          ) : (
            <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center">
              <h2 className="text-base font-semibold text-slate-900">
                No {activeFilter === "gif" ? "GIFs" : `${activeFilter}s`} saved yet
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Switch to another filter or explore more media on the Home page.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="mt-4 cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                Show All Items
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#146EF5]">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Your collection is empty
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Save your favorite photos, videos, and GIFs to find them here anytime.
          </p>
          <NavLink
            to="/"
            className="mt-6 rounded-lg bg-[#146EF5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Explore Media
          </NavLink>
        </div>
      )}
    </section>
  );
};

export default CollectionPage;

/*import Swal from "sweetalert2"
import CollectionCard from "../components/CollectionCard"
import { clearCollection, showSuccessToast } from "../redux/features/collectionSlice"
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import type { MediaItem } from "../types/media"


const CollectionPage = () => {

    const dispatch = useAppDispatch()

    const collection = useAppSelector(state => state.collection.items)

    const removeAll = async () => {
        const result = await Swal.fire({
            title: "Do you want to remove all media?",
            text: `This will permanently delete all ${collection.length} saved items from your collection.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#b45309", // matches Tailwind amber-700
            cancelButtonColor: "#4b5563",  // matches Tailwind gray-600
            confirmButtonText: "Yes, remove all",
            cancelButtonText: "Cancel",
            reverseButtons: true,          // puts Cancel on left, Confirm on right
        })

        if (!result.isConfirmed) return

        dispatch(clearCollection())
        dispatch(showSuccessToast('All media removed from your collection'))
    }

    return (
        <div className="p-4">
            {collection.length > 0 ? (
                <>
                <div className="mb-4 flex justify-end">
                    <button
                    type="button"
                    className="px-5 py-2 rounded bg-amber-800 text-amber-50 hover:bg-amber-900 cursor-pointer"
                    onClick={removeAll}
                    >
                    Remove All
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {(collection as MediaItem[]).map((item) => (
                    <CollectionCard key={`${item.type}-${item.id}`} item={item} />
                    ))}
                </div>
                </>
            ) : (
                <p className="text-center text-gray-500 py-10">
                Your collection is empty.
                </p>
            )}
        </div>
    )
}

export default CollectionPage*/
import { useEffect } from "react";
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/mediaApi";
import {
  setError,
  setGifPagination,
  setLoading,
  setPage,
  setResults,
} from "../redux/features/searchSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import type {
  UnsplashPhotoItem,
  PixabayVideoItem,
  GifItem,
  MediaItem,
} from "../types/media";
import ResultCard from "./ResultCard";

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

const ResultGrid = () => {
  const dispatch = useAppDispatch();

  const {
    query,
    activeTab,
    results,
    loading,
    error,
    page,
    perPage,
    totalItems,
    gifCursors,
    gifNextCursor,
  } = useAppSelector((store) => store.search);

  useEffect(() => {
    if (!query.trim()) return;

    const getData = async () => {
      try {
        dispatch(setLoading());

        let data: MediaItem[] = [];
        let total = 0;

        if (activeTab === "photos") {
          const res = await fetchPhotos(query, page, perPage);
          data = res.results.map(
            (item: UnsplashPhotoItem): MediaItem => ({
              id: item.id,
              type: "photo",
              thumbnail: item.urls.small,
              src: item.urls.full,
              title: item.alt_description || "Photo",
            })
          );
          total = res.total ?? data.length;
        } else if (activeTab === "videos") {
          const res = await fetchVideos(query, page, perPage);
          data = res.hits.map(
            (item: PixabayVideoItem): MediaItem => ({
              id: item.id,
              type: "video",
              thumbnail: item.videos.medium.thumbnail,
              src: item.videos.medium.url,
              title: item.heading || "Video",
            })
          );
          total = res.totalHits ?? res.total ?? data.length;
        } else if (activeTab === "gif") {
          const currentCursor = gifCursors[page - 1] || "";
          const res = await fetchGIF(query, perPage, currentCursor);
          data = res.results.map(
            (item: GifItem): MediaItem => ({
              id: item.id,
              type: "gif",
              thumbnail: item.media_formats.tinygif?.url || "",
              src: item.media_formats.gif?.url || "",
              title: item.title || item.content_description || "GIF",
            })
          );
          dispatch(
            setGifPagination({
              pageIndex: page - 1,
              nextCursor: res.next || null,
            })
          );
          total = data.length;
        }

        dispatch(setResults({ items: data, total }));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to fetch media";
        dispatch(setError(message));
      }
    };

    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, activeTab, page, perPage, dispatch]);

  const isGif = activeTab === "gif";
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const startItem = results.length === 0 ? 0 : (page - 1) * perPage + 1;
  const endItem = isGif
    ? (page - 1) * perPage + results.length
    : Math.min(page * perPage, totalItems || results.length);
  const displayTotal = totalItems || results.length;

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage === page) return;
    if (!isGif && newPage > totalPages) return;
    if (isGif && newPage > page && !gifNextCursor) return;

    dispatch(setPage(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 h-5 w-48 animate-pulse rounded bg-slate-200" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-[4/3] w-full animate-pulse bg-slate-200" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-red-200 bg-red-50/70 px-6 py-10 text-center">
          <h3 className="text-base font-semibold text-red-900">
            Something went wrong
          </h3>
          <p className="mt-1 text-sm text-red-700">{error}</p>
        </div>
      </section>
    );
  }

  if (results.length === 0) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center">
          <h3 className="text-base font-semibold text-slate-900">
            {query.trim() ? `No ${activeTab} found` : "Start exploring media"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {query.trim()
              ? `Try searching for a different keyword instead of "${query}".`
              : "Type a keyword above to search high-quality photos, videos, and GIFs."}
          </p>
        </div>
      </section>
    );
  }

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Results Meta Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <h2 className="text-sm font-medium text-slate-600">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {startItem.toLocaleString()}–{endItem.toLocaleString()}
          </span>
          {!isGif && (
            <>
              {" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {displayTotal.toLocaleString()}
              </span>
            </>
          )}{" "}
          {isGif ? "GIFs" : activeTab} for{" "}
          <span className="font-semibold text-[#146EF5]">"{query}"</span>
        </h2>

        <span className="text-xs font-medium text-slate-500">
          {isGif
            ? `Page ${page}`
            : `Page ${page} of ${totalPages.toLocaleString()}`}
        </span>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(results as MediaItem[]).map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>

      {/* GIF Prev / Next Controls */}
      {isGif && (page > 1 || gifNextCursor) && (
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-600">
            Showing{" "}
            <span className="font-semibold text-slate-900">
              {startItem}–{endItem}
            </span>
          </p>

          <nav aria-label="GIF Pagination" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => handlePageChange(page + 1)}
              disabled={!gifNextCursor}
              className="rounded-lg bg-[#146EF5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        </div>
      )}

      {/* Numbered Pagination (Photos & Videos) */}
      {!isGif && totalPages > 1 && (
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              {startItem.toLocaleString()}–{endItem.toLocaleString()}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-900">
              {displayTotal.toLocaleString()}
            </span>
          </p>

          <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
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
                  className={`min-w-[36px] rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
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
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </section>
  );
};

export default ResultGrid;

/*import { useEffect } from "react"
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/mediaApi"
import { setError, setLoading, setResults } from "../redux/features/searchSlice"
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import type { UnsplashPhotoItem, PixabayVideoItem, GifItem, MediaItem } from "../types/media"
import ResultCard from "./ResultCard"

const ResultGrid = () => {
    const dispatch = useAppDispatch()

    const {query, activeTab, results, loading, error} = useAppSelector((store) => store.search)

    useEffect(() => {

        // Stop immediately if the search query is empty or only spaces
        if (!query.trim()) return;

        const getData = async () => {

            try {
                dispatch(setLoading())

                let data: MediaItem[] = []

                if(activeTab == 'photos') {
                    let res = await fetchPhotos(query)
                    data = res.results.map(
                        (item: UnsplashPhotoItem): MediaItem => ({
                            id:item.id,
                            type:'photo',
                            thumbnail: item.urls.small,
                            src: item.urls.full,
                            title: item.alt_description || "Photo"
                        })
                    )
                }
                else if(activeTab == 'videos') {
                    let res = await fetchVideos(query)
                    data = res.hits.map(
                        (item: PixabayVideoItem): MediaItem => ({
                            id: item.id,
                            type: "video",
                            thumbnail: item.videos.medium.thumbnail,
                            src: item.videos.medium.url,
                            title: item.heading || "Video",
                        })
                    )
                } 
                else if(activeTab == 'gif') {
                    let res = await fetchGIF(query)
                    data = res.results.map(
                        (item: GifItem): MediaItem => ({
                            id: item.id,
                            type: "gif",
                            thumbnail: item.media_formats.tinygif?.url || "",
                            src: item.media_formats.gif?.url || "",
                            title: item.title || item.content_description || "GIF",
                        })
                    )
                }

                dispatch(setResults(data))

            } catch(err) {
                const message = err instanceof Error ? err.message : "Failed to fetch media"
                dispatch(setError(message))
            }

        }

        getData()
    }, [query, activeTab])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>
    

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(results as MediaItem[]).map((item) => (
                <ResultCard key={item.id} item={item} />
            ))}
        </div>
    )
}

export default ResultGrid*/
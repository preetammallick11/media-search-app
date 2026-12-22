import { useEffect, useRef, useState } from "react";
import {
  addCollection,
  showSuccessToast,
  showWarningToast,
} from "../redux/features/collectionSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import type { MediaItem } from "../types/media";

interface ResultCardProps {
  item: MediaItem;
}

interface DownloadOption {
  label: string;
  hint: string;
  url: string;
  ext: string;
}

const getDownloadOptions = (item: MediaItem): DownloadOption[] => {
  if (item.type === "video") {
    return [
      { label: "Standard Video", hint: "MP4", url: item.src, ext: "mp4" },
      { label: "Poster Image", hint: "JPG", url: item.thumbnail, ext: "jpg" },
    ].filter((opt) => Boolean(opt.url));
  }

  if (item.type === "gif") {
    return [
      { label: "Full GIF", hint: "Original", url: item.src, ext: "gif" },
      { label: "Tiny GIF", hint: "Fast", url: item.thumbnail, ext: "gif" },
    ].filter((opt) => Boolean(opt.url));
  }

  // Photos (Unsplash URLs support &w= query param for custom widths)
  const options: DownloadOption[] = [
    { label: "Original", hint: "Full size", url: item.src, ext: "jpg" },
    { label: "Medium", hint: "Small", url: item.thumbnail, ext: "jpg" },
  ];

  return options.filter((opt) => Boolean(opt.url));
};

const ResultCard = ({ item }: ResultCardProps) => {
  const dispatch = useAppDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const collectionItems = useAppSelector(
    (state: any) => state.collection?.items || []
  );

  const isSaved = collectionItems.some(
    (existingItem: MediaItem) =>
      existingItem.id === item.id && existingItem.type === item.type
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addToCollection = (mediaItem: MediaItem) => {
    const saved = localStorage.getItem("collection");
    const oldData: MediaItem[] = saved ? JSON.parse(saved) : [];

    const alreadyExists = oldData.some(
      (existingItem) =>
        existingItem.id === item.id && existingItem.type === item.type
    );

    if (alreadyExists || isSaved) {
      dispatch(showWarningToast("Media is already added"));
      return;
    }

    dispatch(addCollection(mediaItem));
    dispatch(showSuccessToast("Media is added to your collection"));
  };

  const handleDownload = async (option: DownloadOption) => {
    setMenuOpen(false);
    setDownloading(true);

    const safeTitle = (item.title || item.type)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
    const filename = `${safeTitle || "media"}-${item.id}.${option.ext}`;

    try {
      const response = await fetch(option.url);
      if (!response.ok) throw new Error("Network response was not ok");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(blobUrl);
      dispatch(showSuccessToast(`Downloading ${option.label}...`));
    } catch {
      // Fallback if CORS blocks blob download: open in a new tab
      window.open(option.url, "_blank", "noopener,noreferrer");
      dispatch(showWarningToast("Opened in new tab to download"));
    } finally {
      setDownloading(false);
    }
  };

  const downloadOptions = getDownloadOptions(item);

  return (
    <article className="group flex flex-col overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      {/* Media Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-slate-100">
        {item.type === "video" ? (
          <video
            src={item.src}
            poster={item.thumbnail}
            controls
            muted
            loop
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={item.thumbnail || item.src}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}

        {/* Type Badge */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-slate-900/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {item.type}
        </span>
      </div>

      {/* Card Footer */}
      <div className="flex flex-1 items-center justify-between gap-2 p-3.5">
        <p
          className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800"
          title={item.title}
        >
          {item.title}
        </p>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Download with Resolution Selector */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              disabled={downloading || downloadOptions.length === 0}
              onClick={() => setMenuOpen((prev) => !prev)}
              title="Download media"
              aria-label="Download options"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {downloading ? (
                <svg
                  className="h-3.5 w-3.5 animate-spin text-[#146EF5]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth={3}
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
              ) : (
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                  />
                </svg>
              )}
              <svg
                className={`h-3 w-3 text-slate-400 transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Resolution Dropdown Menu */}
            {menuOpen && (
              <div className="absolute bottom-full right-0 z-30 mb-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                <div className="border-b border-slate-100 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Select Quality
                </div>
                {downloadOptions.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => handleDownload(option)}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:bg-blue-50 hover:text-[#146EF5]"
                  >
                    <span>{option.label}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                      {option.hint}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Save / Saved Button */}
          <button
            type="button"
            onClick={() => addToCollection(item)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.97] ${
              isSaved
                ? "border border-blue-200 bg-blue-50 text-[#146EF5]"
                : "bg-[#146EF5] text-white shadow-sm hover:bg-blue-700"
            }`}
          >
            <svg
              className="h-3.5 w-3.5"
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ResultCard;

/*import { addCollection, showSuccessToast, showWarningToast } from "../redux/features/collectionSlice"
import { useAppDispatch } from "../redux/hooks"
import type { MediaItem } from "../types/media"

interface ResultCardProps {
  item: MediaItem
}

const ResultCard = ({ item }: ResultCardProps) => {

    const dispatch = useAppDispatch()

    const addToCollection = (mediaItem: MediaItem) => {

        /** 
         * check if media is already stored 
         * */
        /*const saved = localStorage.getItem("collection")
        const oldData: MediaItem[] = saved ? JSON.parse(saved) : []

        // Prevent saving the exact same item twice
        const alreadyExists = oldData.some(
            (existingItem) => existingItem.id === item.id && existingItem.type === item.type
        )

        if(alreadyExists) {
            dispatch(showWarningToast('Media is already added'))
            return
        } 

        /*
        const newData = [...oldData, item]
        localStorage.setItem("collection", JSON.stringify(newData))*/

        /*dispatch(addCollection(mediaItem))
        dispatch(showSuccessToast('Media is added to your collection'))

    }

    return (
        <div className="rounded overflow-hidden shadow">
            {item.type === "video" ? (
                <video
                src={item.src}
                poster={item.thumbnail}
                controls
                muted
                loop
                className="w-full h-60 object-cover"
                />
            ) : (
                <img
                src={item.thumbnail || item.src}
                alt={item.title}
                className="w-full h-60 object-cover"
                />
            )}
            <p className="p-2 text-sm truncate">{item.title}</p>
            <button className="px-3 py-2 bg-amber-600" onClick={() => addToCollection(item)}>Save</button>
        </div>
    )
}

export default ResultCard*/
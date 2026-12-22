import { useEffect, useRef, useState } from "react";
import {
  removeCollection,
  showSuccessToast,
  showWarningToast,
} from "../redux/features/collectionSlice";
import { useAppDispatch } from "../redux/hooks";
import type { MediaItem } from "../types/media";
import Swal from "sweetalert2";

interface CollectionCardProps {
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

  return [
    { label: "Original", hint: "Full size", url: item.src, ext: "jpg" },
    { label: "Medium", hint: "Small", url: item.thumbnail, ext: "jpg" },
  ].filter((opt) => Boolean(opt.url));
};

const CollectionCard = ({ item }: CollectionCardProps) => {
  const dispatch = useAppDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

    const removeFromCollection = async (mediaItem: MediaItem) => {
        const result = await Swal.fire({
            title: "Remove this item?",
            text: `"${mediaItem.title || mediaItem.type}" will be removed from your collection.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626", // red-600
            cancelButtonColor: "#64748b",  // slate-500
            confirmButtonText: "Yes, remove it",
            cancelButtonText: "Cancel",
            reverseButtons: true,
        });

        if (!result.isConfirmed) return;

        dispatch(removeCollection(mediaItem.id));
        dispatch(showSuccessToast("Removed from collection"));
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

          {/* Remove Button */}
          <button
            type="button"
            onClick={() => removeFromCollection(item)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.97]"
          >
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V5a1 1 0 011-1h4a1 1 0 011 1v2"
              />
            </svg>
            <span>Remove</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default CollectionCard;


/*import { Slide, toast } from "react-toastify"
import { removeCollection, showSuccessToast } from "../redux/features/collectionSlice"
import { useAppDispatch } from "../redux/hooks"
import type { MediaItem } from "../types/media"

interface CollectionCardProps {
  item: MediaItem
}

const CollectionCard = ({ item }: CollectionCardProps) => {

    const dispatch = useAppDispatch()

    const removeFromCollection = (mediaItem: MediaItem) => {
        dispatch(removeCollection(mediaItem.id))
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
            <button className="px-3 py-2 bg-amber-600" onClick={() => removeFromCollection(item)}>Remove</button>
        </div>
    )
}

export default CollectionCard*/
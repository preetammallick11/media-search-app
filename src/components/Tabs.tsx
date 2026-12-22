import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setActiveTabs } from "../redux/features/searchSlice";

const TABS = [
  {
    id: "photos",
    label: "Photos",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
      </svg>
    ),
  },
  {
    id: "videos",
    label: "Videos",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <polygon points="23 7 16 12 23 17 23 7" strokeLinejoin="round" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: "gif",
    label: "GIFs",
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 9.5l5 2.5-5 2.5v-5z" />
      </svg>
    ),
  },
];

const Tabs = () => {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector((state) => state.search.activeTab);

  return (
    <div className="mx-auto flex w-full max-w-7xl justify-center px-4 pb-8 pt-2 sm:px-6 lg:px-8">
      <div
        role="tablist"
        aria-label="Media type"
        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 shadow-sm"
      >
        {TABS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => dispatch(setActiveTabs(item.id))}
              className={`flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                isActive
                  ? "bg-[#146EF5] text-white shadow-sm shadow-[#146EF5]/25"
                  : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;


/*import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { setActiveTabs } from "../redux/features/searchSlice"

const Tabs = () => {

    const tabs = ['photos', 'videos', 'gif']

    const dispatch = useAppDispatch()

    const activeTab = useAppSelector((state) => state.search.activeTab)

    return (
    <div>
        {tabs.map((item, i) => {
            return (
                <button 
                    key={i} 
                    onClick={() => dispatch(setActiveTabs(item))}
                    className={`${activeTab==item ? 'active' : 'inactive'} bg-amber-400 py-3 px-5`}
                >{item}</button>
            )
        })}
    </div>
  )
}

export default Tabs*/
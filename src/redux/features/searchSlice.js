import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        activeTab: "photos",
        results: [],
        loading: false,
        error: null,
        page: 1,
        perPage: 20,
        totalItems: 0,
        gifCursors: [""],    // index 0 = page 1 (""), index 1 = page 2 ("Mg=="), etc.
        gifNextCursor: null, // next cursor returned by KLIPY
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload;
            state.page = 1;
            state.gifCursors = [""];
            state.gifNextCursor = null;
        },
        setActiveTabs(state, action) {
            state.activeTab = action.payload;
            state.page = 1;
            state.gifCursors = [""];
            state.gifNextCursor = null;
        },
        setPage(state, action) {
            state.page = action.payload;
        },
        setGifPagination(state, action) {
            const { pageIndex, nextCursor } = action.payload;
            state.gifNextCursor = nextCursor || null;
            if (nextCursor && !state.gifCursors[pageIndex + 1]) {
                state.gifCursors[pageIndex + 1] = nextCursor;
            }
        },
        setLoading(state) {
            state.loading = true;
            state.error = null;
        },
        setResults(state, action) {
            state.loading = false;
            if (Array.isArray(action.payload)) {
                state.results = action.payload;
                state.totalItems = action.payload.length;
            } else {
                state.results = action.payload.items;
                state.totalItems = action.payload.total;
            }
        },
        setError(state, action) {
            state.error = action.payload;
            state.loading = false;
        },
        clearResults(state) {
            state.error = null;
            state.loading = false;
            state.results = [];
            state.page = 1;
            state.totalItems = 0;
            state.gifCursors = [""];
            state.gifNextCursor = null;
        },
    },
});

export const {
    setQuery,
    setActiveTabs,
    setPage,
    setGifPagination,
    setLoading,
    setError,
    setResults,
    clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;

/*import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        activeTab: 'photos',
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload
        },
        setActiveTabs(state, action) {
            state.activeTab = action.payload
        },
        setLoading(state){
            state.loading = true
            state.error = null
        },
        setResults(state, action) {
            state.results = action.payload
            state.loading = false
        },
        setError(state, action) {   
            state.error = action.payload
            state.loading = false
        },
        clearResults(state) {
            state.error = null
            state.loading = false
            state.results = []
        }
    }
})

export const {
    setQuery,
    setActiveTabs,
    setLoading,
    setError,
    setResults,
    clearResults
} = searchSlice.actions

export default searchSlice.reducer*/
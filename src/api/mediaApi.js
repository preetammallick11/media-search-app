import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;

const UNSPLASH_URL = "https://api.unsplash.com/search/photos";
const KLIPY_URL = "https://api.klipy.com/v2/search";
const PIXABAY_URL = "https://pixabay.com/api/videos/";

/** fetch photos from Unsplash */
export async function fetchPhotos(query, page = 1, per_page = 20) {
    const res = await axios.get(UNSPLASH_URL, {
        params: {
            query,
            page,
            per_page,
        },
        headers: {
            Authorization: `Client-ID ${UNSPLASH_KEY}`,
        },
    });

    return res.data;
}

/** fetch videos from Pixabay */
export async function fetchVideos(query, page = 1, per_page = 20) {
    const res = await axios.get(PIXABAY_URL, {
        params: {
            q: query,
            page,
            per_page,
            key: PIXABAY_KEY,
            safesearch: true,
        },
    });

    return res.data;
}

/** fetch GIF from KLIPY */
export async function fetchGIF(query, limit = 20, pos = "") {
    const res = await axios.get(KLIPY_URL, {
        params: {
            q: query,
            limit,
            key: KLIPY_KEY,
            ...(pos && { pos }),
        },
    });

    return res.data;
}

/*import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

const UNSPLASH_URL = 'https://api.unsplash.com/search/photos';
const KLIPY_URL = 'https://api.klipy.com/v2/search';
const PIXABAY_URL = 'https://pixabay.com/api/videos/';

/** fetch photos from Unsplash */
/*export async function fetchPhotos(query, page=1, per_page=20) {
    const res = await axios.get(UNSPLASH_URL, {
        params: {
            query, 
            page, 
            per_page
        },
        headers: {
            Authorization: `Client-ID ${UNSPLASH_KEY}`
        }
    });

    return res.data
}

/** fetch videos from Pixabay */
/*export async function fetchVideos(query, page=1, per_page=20) {
    const res = await axios.get(PIXABAY_URL, {
        params: {
            q: query,
            page,
            per_page,
            key: PIXABAY_KEY,
            safesearch: true,
        },
    });
    
    return res.data
}

/** fetch GIF from KLIPY */
/*export async function fetchGIF(query, limit=20) {
    const res = await axios.get(KLIPY_URL, {
        params: {
            q: query,
            limit,
            key: KLIPY_KEY
        }
    });
    
    return res.data
}*/
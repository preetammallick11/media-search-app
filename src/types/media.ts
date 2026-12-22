export interface UnsplashPhotoItem {
    id: string;
    alt_description: string | null;
    urls: {
        small: string;
        full: string;
    };
}

export interface PixabayVideoItem {
    id: number;
    heading: string;
    videos: {
        medium: {
            url: string;
            thumbnail: string;
        };
    };
}

export interface GifItem {
    id: string;
    content_description?: string;
    title?: string;
    media_formats: {
        tinygif?: { url: string };
        gif?: { url: string };
    };
}

export interface MediaItem {
    id: string | number;
    type: 'photo' | 'video' | 'gif';
    thumbnail: string;
    src: string;
    title: string;
}
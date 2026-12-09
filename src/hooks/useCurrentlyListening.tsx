import { isObject, stringOr, useWorkerData } from "./useWorkerData";

export type TopArtist = {
	name: string;
	url: string;
	imageUrl: string | null;
	genres: string[];
};

/**
 * Emily's top Spotify artist over the last ~4 weeks. `data` is null when
 * Spotify has too little listening history to rank artists.
 */
export const useCurrentlyListening = () =>
	useWorkerData("/spotify", parseSpotify);

function parseSpotify(body: unknown): TopArtist | null | undefined {
	if (!isObject(body) || !("artist" in body)) return undefined;
	const { artist } = body;
	if (artist === null) return null;
	if (
		!isObject(artist) ||
		typeof artist.name !== "string" ||
		typeof artist.url !== "string"
	) {
		return undefined;
	}
	return {
		name: artist.name,
		url: artist.url,
		imageUrl: stringOr(artist.imageUrl, null),
		genres: Array.isArray(artist.genres)
			? artist.genres.filter((genre) => typeof genre === "string")
			: [],
	};
}

/**
 * GET /spotify: Emily's top artist on Spotify over the last ~4 weeks
 * (Spotify's "short_term" time range).
 *
 * Result: { artist: { name, url, imageUrl, genres } | null }
 *   - artist is null when Spotify has too little listening history.
 *   - Throws when credentials are missing or Spotify returns an error.
 *
 * Uses a long-lived refresh token (scope: user-top-read) to get
 * short-lived access tokens. Credentials come from Worker secrets, never
 * from source: see `.dev.vars.example`.
 */

export type SpotifyEnv = {
	SPOTIFY_CLIENT_ID?: string;
	SPOTIFY_CLIENT_SECRET?: string;
	SPOTIFY_REFRESH_TOKEN?: string;
};

export type Artist = {
	name: string;
	url: string;
	imageUrl: string | null;
	genres: string[];
};

export type SpotifyResult = { artist: Artist | null };

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const TOP_ARTIST_URL =
	"https://api.spotify.com/v1/me/top/artists?time_range=short_term&limit=1";

// Access tokens last an hour; reuse one until shortly before it expires.
let accessToken: { value: string; expires: number } | null = null;

export async function fetchTopArtist(env: SpotifyEnv): Promise<SpotifyResult> {
	const token = await getAccessToken(env);
	const response = await fetch(TOP_ARTIST_URL, {
		headers: { Authorization: `Bearer ${token}` },
	});
	if (!response.ok) {
		// 401: token expired early. 403: refresh token lacks user-top-read.
		if (response.status === 401) accessToken = null;
		throw new Error(`Spotify top artists responded ${response.status}`);
	}

	const data = (await response.json()) as TopArtistsResponse;
	const artist = data.items?.[0];
	if (!artist) return { artist: null };

	return {
		artist: {
			name: artist.name,
			url: artist.external_urls.spotify,
			imageUrl: artist.images[0]?.url ?? null,
			genres: artist.genres,
		},
	};
}

async function getAccessToken(env: SpotifyEnv): Promise<string> {
	if (accessToken && accessToken.expires > Date.now()) {
		return accessToken.value;
	}

	const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
		env;
	if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
		throw new Error("Spotify credentials are not configured");
	}

	const response = await fetch(TOKEN_URL, {
		method: "POST",
		headers: {
			Authorization: `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}`,
			"Content-Type": "application/x-www-form-urlencoded",
		},
		body: new URLSearchParams({
			grant_type: "refresh_token",
			refresh_token: SPOTIFY_REFRESH_TOKEN,
		}),
	});
	if (!response.ok) {
		throw new Error(`Spotify token endpoint responded ${response.status}`);
	}

	const data = (await response.json()) as TokenResponse;
	accessToken = {
		value: data.access_token,
		expires: Date.now() + (data.expires_in - 60) * 1000,
	};
	return accessToken.value;
}

/** The parts of Spotify's responses this Worker reads. */
type TokenResponse = { access_token: string; expires_in: number };

type TopArtistsResponse = {
	items?: {
		name: string;
		genres: string[];
		images: { url: string }[];
		external_urls: { spotify: string };
	}[];
};

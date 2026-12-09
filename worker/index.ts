/**
 * Cloudflare Worker that serves the live data in the site's "Currently" card.
 *
 *   GET /goodreads  first book on Emily's currently-reading shelf
 *   GET /spotify    Emily's top artist over the last ~4 weeks
 *
 * Each route caches its result per Worker instance (the Cache API isn't
 * available on workers.dev) and tells browsers to cache it too. Any failure
 * returns HTTP 502, and the site falls back to its static values.
 */

import { fetchCurrentlyReading } from "./goodreads";
import { fetchTopArtist, type SpotifyEnv } from "./spotify";

type Env = SpotifyEnv;

type Route = {
	/** Seconds to reuse a result before fetching again. */
	cacheSeconds: number;
	load: (env: Env) => Promise<unknown>;
	cached?: { body: unknown; expires: number };
};

const routes: Record<string, Route> = {
	"/goodreads": { cacheSeconds: 60 * 60, load: () => fetchCurrentlyReading() },
	// Short-term top artists change slowly, so an hour is plenty.
	"/spotify": { cacheSeconds: 60 * 60, load: fetchTopArtist },
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method === "OPTIONS") {
			return new Response(null, { headers: corsHeaders() });
		}
		if (request.method !== "GET") {
			return json({ error: "Method not allowed" }, 405);
		}

		const path = new URL(request.url).pathname;
		const route = routes[path];
		if (!route) {
			return json({ error: "Not found" }, 404);
		}

		if (route.cached && route.cached.expires > Date.now()) {
			return json(route.cached.body, 200, route.cacheSeconds);
		}

		try {
			const body = await route.load(env);
			route.cached = { body, expires: Date.now() + route.cacheSeconds * 1000 };
			return json(body, 200, route.cacheSeconds);
		} catch (error) {
			console.error(`${path} failed:`, error);
			return json({ error: "Upstream request failed" }, 502);
		}
	},
};

function corsHeaders(): HeadersInit {
	// The data is public, so any site may read it.
	return {
		"Access-Control-Allow-Origin": "*",
		"Access-Control-Allow-Methods": "GET, OPTIONS",
	};
}

function json(body: unknown, status: number, maxAge = 0): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json",
			"Cache-Control": maxAge ? `public, max-age=${maxAge}` : "no-store",
			...corsHeaders(),
		},
	});
}

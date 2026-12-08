import { useEffect, useState } from "react";

export type CurrentBook = {
	title: string;
	author: string;
	url: string;
	coverUrl: string | null;
};

/**
 * - loading: request in flight
 * - reading: Goodreads returned a book
 * - between-books: Goodreads returned no book
 * - error: no Worker URL configured, request failed, timed out or returned
 *   something unexpected; the card shows its static fallback instead
 */
export type CurrentlyReading =
	| { status: "loading" }
	| { status: "reading"; book: CurrentBook }
	| { status: "between-books" }
	| { status: "error" };

const WORKER_URL = import.meta.env.VITE_CURRENTLY_READING_URL;
const TIMEOUT_MS = 4000;

/** Fetches Emily's current Goodreads book from the Cloudflare Worker in `worker/`. */
export const useCurrentlyReading = (): CurrentlyReading => {
	const [state, setState] = useState<CurrentlyReading>(
		WORKER_URL ? { status: "loading" } : { status: "error" },
	);

	useEffect(() => {
		if (!WORKER_URL) return;

		const controller = new AbortController();
		let timedOut = false;
		const timeout = setTimeout(() => {
			timedOut = true;
			controller.abort();
		}, TIMEOUT_MS);

		fetch(WORKER_URL, { signal: controller.signal })
			.then((response) => {
				if (!response.ok) throw new Error(`Worker responded ${response.status}`);
				return response.json();
			})
			.then((data: unknown) => setState(parseResponse(data)))
			.catch(() => {
				// Aborted on unmount: leave state alone. Timed out: fall back.
				if (controller.signal.aborted && !timedOut) return;
				setState({ status: "error" });
			})
			.finally(() => clearTimeout(timeout));

		return () => {
			clearTimeout(timeout);
			controller.abort();
		};
	}, []);

	return state;
};

function parseResponse(data: unknown): CurrentlyReading {
	if (typeof data !== "object" || data === null || !("book" in data)) {
		return { status: "error" };
	}
	const { book } = data;
	if (book === null) return { status: "between-books" };
	if (
		typeof book === "object" &&
		typeof (book as CurrentBook).title === "string" &&
		typeof (book as CurrentBook).url === "string"
	) {
		const { title, author, url, coverUrl } = book as CurrentBook;
		return {
			status: "reading",
			book: {
				title,
				author: typeof author === "string" ? author : "",
				url,
				coverUrl: typeof coverUrl === "string" ? coverUrl : null,
			},
		};
	}
	return { status: "error" };
}

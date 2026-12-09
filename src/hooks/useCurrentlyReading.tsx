import { isObject, stringOr, useWorkerData } from "./useWorkerData";

export type CurrentBook = {
	title: string;
	author: string;
	url: string;
	coverUrl: string | null;
};

/** `data` is null when Emily isn't reading anything ("between books"). */
export const useCurrentlyReading = () =>
	useWorkerData("/goodreads", parseGoodreads);

function parseGoodreads(body: unknown): CurrentBook | null | undefined {
	if (!isObject(body) || !("book" in body)) return undefined;
	const { book } = body;
	if (book === null) return null;
	if (
		!isObject(book) ||
		typeof book.title !== "string" ||
		typeof book.url !== "string"
	) {
		return undefined;
	}
	return {
		title: book.title,
		author: stringOr(book.author, ""),
		url: book.url,
		coverUrl: stringOr(book.coverUrl, null),
	};
}

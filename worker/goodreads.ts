/**
 * GET /goodreads: the first book on Emily's Goodreads "currently reading"
 * list.
 *
 * Result: { book: { title, author, url, coverUrl } | null }
 *   - book is null when Emily isn't reading anything.
 *   - Throws when Goodreads is down or the page layout changed.
 *
 * The shelf page (/review/list/...) requires sign-in, so this reads the
 * "Currently Reading" box on the public profile page instead.
 */

const PROFILE_URL = "https://www.goodreads.com/user/show/159340810-emily-lewis";
const GOODREADS_ORIGIN = "https://www.goodreads.com";

export type Book = {
	title: string;
	author: string;
	url: string;
	coverUrl: string | null;
};

export type GoodreadsResult = { book: Book | null };

export async function fetchCurrentlyReading(): Promise<GoodreadsResult> {
	const response = await fetch(PROFILE_URL, {
		headers: {
			// Goodreads serves a stripped-down page to unknown clients.
			"User-Agent":
				"Mozilla/5.0 (compatible; personal-website-currently-reading/1.0)",
			Accept: "text/html",
		},
	});
	if (!response.ok) {
		throw new Error(`Goodreads responded ${response.status}`);
	}

	// Filled in by the HTMLRewriter handlers below.
	const found = {
		description: null as string | null,
		title: null as string | null,
		href: null as string | null,
		coverUrl: null as string | null,
		author: "",
	};
	let inFirstBook = false;
	let firstBookDone = false;
	let authorDone = false;

	// HTMLRewriter is Cloudflare's built-in streaming HTML parser.
	await new HTMLRewriter()
		.on('meta[name="description"]', {
			element(el) {
				found.description ??= el.getAttribute("content");
			},
		})
		// Each book in the box is a ".Updates" block; take only the first.
		.on("#currentlyReadingReviews .Updates", {
			element(el) {
				if (firstBookDone) return;
				inFirstBook = true;
				el.onEndTag(() => {
					inFirstBook = false;
					firstBookDone = true;
				});
			},
		})
		// The cover link's title attribute is the plain title, without the
		// series suffix ("(Hoid's Travails, #2)") that .bookTitle has.
		.on("#currentlyReadingReviews .firstcol a[title]", {
			element(el) {
				if (!inFirstBook || found.title) return;
				found.title = el.getAttribute("title");
				found.href = el.getAttribute("href");
			},
		})
		.on("#currentlyReadingReviews .firstcol img", {
			element(el) {
				if (!inFirstBook || found.coverUrl) return;
				found.coverUrl = el.getAttribute("src");
			},
		})
		.on("#currentlyReadingReviews a.authorName", {
			element(el) {
				if (!inFirstBook || authorDone) return;
				el.onEndTag(() => {
					authorDone = true;
				});
			},
			text(chunk) {
				if (inFirstBook && !authorDone) found.author += chunk.text;
			},
		})
		.transform(response)
		.arrayBuffer();

	if (found.title && found.href) {
		return {
			book: {
				title: decodeEntities(found.title).trim(),
				author: decodeEntities(found.author).trim(),
				url: new URL(found.href, GOODREADS_ORIGIN).toString(),
				coverUrl: found.coverUrl,
			},
		};
	}

	// No book found. The profile description ("... is currently reading X")
	// tells "not reading anything" apart from "the page layout changed".
	const summary = found.description;
	if (summary === null) {
		throw new Error("Profile page has no description; layout may have changed");
	}
	if (summary.includes("currently reading")) {
		throw new Error("Profile says a book is in progress but none was found");
	}
	return { book: null };
}

function decodeEntities(text: string): string {
	return text
		.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
		.replace(/&quot;/g, '"')
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&amp;/g, "&");
}

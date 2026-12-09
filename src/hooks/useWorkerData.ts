import { useEffect, useState } from "react";

const WORKER_URL = import.meta.env.VITE_WORKER_URL;
const TIMEOUT_MS = 4000;

/**
 * - loading: request in flight
 * - ready: the Worker answered and `parse` accepted the response
 * - error: no Worker URL configured, request failed, timed out, or `parse`
 *   rejected the response; callers show a static fallback instead
 */
export type WorkerData<T> =
	| { status: "loading" }
	| { status: "ready"; data: T }
	| { status: "error" };

/**
 * Fetches one route of the Cloudflare Worker in `worker/` once, on mount.
 * `parse` returns `undefined` for a response it doesn't recognise.
 */
export const useWorkerData = <T>(
	path: string,
	parse: (body: unknown) => T | undefined,
): WorkerData<T> => {
	const [state, setState] = useState<WorkerData<T>>(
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

		fetch(new URL(path, WORKER_URL), { signal: controller.signal })
			.then((response) => {
				if (!response.ok) throw new Error(`Worker responded ${response.status}`);
				return response.json();
			})
			.then((body: unknown) => {
				const data = parse(body);
				setState(
					data === undefined ? { status: "error" } : { status: "ready", data },
				);
			})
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
		// `parse` is a module-level function in every caller, so it never changes.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [path]);

	return state;
};

/** Narrows an unknown JSON value to an object, for the `parse` functions. */
export const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null;

/** A string field, or `fallback` if it's missing or not a string. */
export const stringOr = <F>(value: unknown, fallback: F): string | F =>
	typeof value === "string" ? value : fallback;

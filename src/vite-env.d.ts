/// <reference types="vite/client" />

// Camera exports use uppercase extensions, which vite/client does not declare.
declare module "*.JPG" {
	const src: string;
	export default src;
}

interface ImportMetaEnv {
	/** Base URL of the Cloudflare Worker in `worker/`. Unset: the "Currently" card shows its fallbacks. */
	readonly VITE_WORKER_URL?: string;
}

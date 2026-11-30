/// <reference types="vite/client" />

// Camera exports use uppercase extensions, which vite/client does not declare.
declare module "*.JPG" {
	const src: string;
	export default src;
}

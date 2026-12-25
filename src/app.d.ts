// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
	namespace Cloudflare {
		interface Env {
			/** Optional secret set on the Worker. See "Turning on email" in README.md. */
			INQUIRY_TO_OVERRIDE?: string;
		}
	}
}

export {};

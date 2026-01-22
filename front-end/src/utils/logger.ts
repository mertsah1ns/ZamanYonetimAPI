/**
 * Production-safe logger utility
 */
const isDevelopment = import.meta.env.DEV;

export const logger = {
	log: (...args: unknown[]) => {
		if (isDevelopment) {
			console.log(...args);
		}
	},
	error: (...args: unknown[]) => {
		// Errors should always be logged, even in production
		console.error(...args);
	},
	warn: (...args: unknown[]) => {
		if (isDevelopment) {
			console.warn(...args);
		}
	},
	debug: (...args: unknown[]) => {
		if (isDevelopment) {
			console.debug(...args);
		}
	},
};

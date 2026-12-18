import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "csv-aoiro",
		compatibilityDate: "2026-12-10",
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});

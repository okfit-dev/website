import { defineConfig } from "@rspress/core";

export default defineConfig({
	root: "docs",
	title: "okfit",
	description: "Node.js tooling for the Open Knowledge Format (OKF)",
	outDir: "dist",
	siteOrigin: "https://okfit.dev",
	route: {
		cleanUrls: true,
	},
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: { "@": path.resolve(__dirname, "./src") },
	},
	server: {
		port: 3000,
		proxy: {
			// proxy /api/* to your Flask backend
			"/api": {
				target: "http://127.0.0.1:5000",
				changeOrigin: true,
				secure: false,
			},
		},
	},
});

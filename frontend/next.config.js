/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		optimizePackageImports: ["lucide-react"],
	},
	images: {
		domains: [
			"localhost",
			"res.cloudinary.com",
			"lh3.googleusercontent.com",
			"png.pngtree.com",
		],
		dangerouslyAllowSVG: true,
	},
};

export default nextConfig;

import React from "react";
import { Poppins } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/Layout/ThemeProvider";
import { Header } from "@/components/Layout/Header";
import { NextAuthProvider } from "@/components/Layout/NextAuthProvider";
import { SidebarProvider } from "@/contexts/sidebar-context";
import ScrollToTop from "@/components/Layout/ScrollToTop";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "700"],

	display: "swap",
	variable: "--font-poppins",
});

// Server-side default theme. Keep in sync with ThemeProvider's defaultTheme prop.
const DEFAULT_THEME = "dark";

export const metadata = {
	title: "AI House Plans - Intelligent Floor Plan Generator",
	description:
		"Create beautiful, functional floor plans with AI assistance. Design your dream home with intelligent room layouts and modern architectural features.",
	keywords:
		"floor plans, house design, AI architecture, home planning, interior design",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		// Apply the server-side default theme class to <html> so CSS variables and
		// utilities that depend on `.dark`/`.light` are present on initial render.
		<html
			lang="en"
			className={`${poppins.variable} ${
				DEFAULT_THEME === "dark" ? "dark" : DEFAULT_THEME
			}`}
			suppressHydrationWarning>
			{/* Inline script runs before React hydration and sets the theme from localStorage
          if available. This eliminates the visual flicker when users have a saved
          preference. */}
			<head />
			<body className="antialiased font-sans">
				<script
					dangerouslySetInnerHTML={{
						__html: `
          (function(){
            try {
              var key = 'ai-floorplan-theme';
              var theme = localStorage.getItem(key);
              if(theme){
                document.documentElement.classList.remove('light','dark');
                document.documentElement.classList.add(theme);
              }
            } catch (e) { /* ignore */ }
          })();
        `,
					}}
				/>

				<NextAuthProvider>
					<ThemeProvider
						attribute="class"
						defaultTheme={DEFAULT_THEME}
						enableSystem={false}
						storageKey="ai-floorplan-theme">
						<SidebarProvider>
							<Header />
							<main>{children}</main>
							<ScrollToTop />
						</SidebarProvider>
					</ThemeProvider>
				</NextAuthProvider>
			</body>
		</html>
	);
}

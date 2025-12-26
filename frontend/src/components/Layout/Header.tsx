"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Layout/Logo";
import { ProfileMenu } from "@/components/Layout/Header/ProfileMenu";
import { Menu, X, Sun, Moon, History, Settings } from "lucide-react";
import { useTheme } from "@/components/Layout/ThemeProvider";
import { useSidebar } from "@/contexts/sidebar-context";

export function Header() {
	const router = useRouter();
	const pathname = usePathname();
	const { data: session, status } = useSession();
	const [hasAuthCookie, setHasAuthCookie] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isSidebarMenuOpen, setIsSidebarMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const { theme, setTheme } = useTheme();
	const { toggleHistorySidebar, toggleDesignSidebar } = useSidebar();

	// Check if we're on the generate page
	const isCreatePage = pathname === "/generate";

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Detect presence of NextAuth session cookie on mount. If a session cookie
	// exists we show a loading skeleton while NextAuth resolves; otherwise we
	// immediately show the Login button to avoid a brief skeleton for anonymous users.
	useEffect(() => {
		try {
			if (typeof document !== 'undefined' && document.cookie) {
				const c = document.cookie;
				const hasCookie = c.includes('next-auth.session-token') || c.includes('__Secure-next-auth.session-token') || c.includes('next-auth.callback-url');
				setHasAuthCookie(Boolean(hasCookie));
			} else {
				setHasAuthCookie(false);
			}
		} catch (e) {
			setHasAuthCookie(false);
		}
	}, []);

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	const handleLogoClick = () => {
		if (pathname === "/") {
			window.scrollTo({ top: 0, behavior: "smooth" });
		} else {
			router.push("/");
		}
	};

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isScrolled
					? "bg-background/80 backdrop-blur-lg shadow-md"
					: "bg-transparent backdrop-blur-none shadow-none"
			}`}>
			<div className="mx-auto px-4 py-3">
				<div className="flex items-center justify-between">
					{/* Left side - Logo with hamburger menu on mobile */}
					<div className="flex items-center gap-2">
						{/* moved hamburger - now shown in mobile-right controls after login/profile */}

						<div
							className="flex items-center gap-2 cursor-pointer group"
							onClick={handleLogoClick}>
							<Logo size="small" className="relative z-10" />
						</div>
					</div>

					<div className="hidden lg:flex items-center space-x-4">
						<div className="flex items-center gap-3">
							<div className="relative group">
								<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>
								<Button
									variant="ghost"
									size="icon"
									onClick={toggleTheme}
									className="relative bg-foreground/5 text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-colors duration-300 z-10">
									{theme === "dark" ? (
											<Sun className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" />
										) : (
											<Moon className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" />
										)}
								</Button>
							</div>
							{status === "loading" && hasAuthCookie ? (
								<div className="w-10 h-10 rounded-full bg-foreground/5 animate-pulse"></div>
							) : status === "authenticated" && session ? (
								<ProfileMenu user={session.user} />
							) : (
								<Button
									onClick={() => router.push("/login")}
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-6 shadow-md hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 max-[425px]:px-3 max-[425px]:py-1.5 max-[425px]:text-xs">
									Login
								</Button>
							)}
						</div>
					</div>

					<div className="lg:hidden flex items-center gap-2">
						<div className="relative group">
							<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleTheme}
								className="relative bg-foreground/5 text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-colors duration-300 z-10 max-[425px]:p-1">
								{theme === "dark" ? (
									<Sun className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" />
								) : (
									<Moon className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" />
								)}
							</Button>
						</div>
						{status === "loading" && hasAuthCookie ? (
							<div className="w-10 h-10 rounded-full bg-foreground/5 animate-pulse"></div>
						) : status === "authenticated" && session ? (
							<ProfileMenu user={session.user} />
						) : (
							<Button
								onClick={() => router.push("/login")}
								className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-4 py-2 text-sm shadow-md hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 max-[425px]:px-3 max-[425px]:py-1 max-[425px]:text-xs">
								Login
							</Button>
						)}

						{/* Create-page hamburger (mobile) - rendered after login/profile */}
						{isCreatePage && (
							<div className="relative">
								<Button
									variant="ghost"
									size="icon"
									onClick={() => setIsSidebarMenuOpen(!isSidebarMenuOpen)}
									className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-500/20 rounded-full transition-all duration-300 -mr-1">
									{isSidebarMenuOpen ? <X className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" /> : <Menu className="h-5 w-5 max-[425px]:h-4 max-[425px]:w-4" />}
								</Button>

								<AnimatePresence>
									{isSidebarMenuOpen && (
										<>
											<motion.div
												initial={{ opacity: 0 }}
												animate={{ opacity: 1 }}
												exit={{ opacity: 0 }}
												onClick={() => setIsSidebarMenuOpen(false)}
												className="fixed inset-0 top-16 bg-black/20 backdrop-blur-sm z-40"
											/>

											<motion.div
												initial={{ opacity: 0, y: -10, scale: 0.95 }}
												animate={{ opacity: 1, y: 0, scale: 1 }}
												exit={{ opacity: 0, y: -10, scale: 0.95 }}
												transition={{ duration: 0.2 }}
												className="absolute right-0 top-12 z-50 w-56 rounded-xl bg-background/95 backdrop-blur-xl border border-foreground/10 shadow-xl overflow-hidden">
												<div className="p-2">
													<button
														onClick={() => {
															toggleHistorySidebar();
															setIsSidebarMenuOpen(false);
														}}
														className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-foreground/10 transition-colors text-left group">
														<div className="relative">
															<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
															<div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
																<History className="h-4 w-4 text-purple-500" />
															</div>
														</div>
														<div className="flex-1">
															<div className="text-sm font-medium text-foreground/90">History</div>
															<div className="text-xs text-foreground/60">View past designs</div>
														</div>
													</button>

													<button
														onClick={() => {
															toggleDesignSidebar();
															setIsSidebarMenuOpen(false);
														}}
														className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-foreground/10 transition-colors text-left group mt-1">
														<div className="relative">
															<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
															<div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
																<Settings className="h-4 w-4 text-purple-500" />
															</div>
														</div>
														<div className="flex-1">
															<div className="text-sm font-medium text-foreground/90">Designer</div>
															<div className="text-xs text-foreground/60">Customize floor plan</div>
														</div>
													</button>
												</div>
											</motion.div>
										</>
									)}
								</AnimatePresence>
							</div>
						)}
					</div>
				</div>
			</div>
		</header>
	);
}

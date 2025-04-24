"use client";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Logo } from "./Logo";

export function Header() {
	const navigate = useNavigate();
	const location = useLocation();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	// Add this function to handle logo click
	const handleLogoClick = () => {
		if (location.pathname === "/") {
			// If on home page, scroll to top smoothly
			window.scrollTo({
				top: 0,
				behavior: "smooth",
			});
		} else {
			// If on any other page, navigate to home
			navigate("/");
		}
	};

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isScrolled
					? "bg-background/80 backdrop-blur-lg shadow-md"
					: "bg-transparent backdrop-blur-none shadow-none"
			}`}>
			<div className="container mx-auto px-6 py-3">
				<div className="flex items-center justify-between">
					{/* Logo - updated with new click handler */}
					<div
						className="flex items-center gap-2 cursor-pointer group"
						onClick={handleLogoClick}>
						<Logo size="small" className="relative z-10" />
					</div>

					{/* Desktop Navigation - simplified with just theme toggle and login */}
					<div className="hidden md:flex items-center space-x-4">
						<div className="flex items-center gap-3">
							<div className="relative group">
								<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>
								<Button
									variant="ghost"
									size="icon"
									onClick={toggleTheme}
									className="relative bg-foreground/5 text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-colors duration-300 z-10">
									{theme === "dark" ? (
										<Sun className="h-5 w-5" />
									) : (
										<Moon className="h-5 w-5" />
									)}
								</Button>
							</div>
							<Button
								onClick={() => navigate("/login")}
								className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-6 shadow-md hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
								Login
							</Button>
						</div>
					</div>

					{/* Mobile Menu Button - enhanced styling */}
					<div className="md:hidden flex items-center gap-2">
						<div className="relative group">
							<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleTheme}
								className="relative bg-foreground/5 text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-colors duration-300 z-10">
								{theme === "dark" ? (
									<Sun className="h-5 w-5" />
								) : (
									<Moon className="h-5 w-5" />
								)}
							</Button>
						</div>
						<Button
							variant="ghost"
							size="icon"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-transform duration-300">
							{isMenuOpen ? (
								<X className="h-6 w-6" />
							) : (
								<Menu className="h-6 w-6" />
							)}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation - simplified with just login */}
				{isMenuOpen && (
					<div className="md:hidden pt-4 pb-2">
						<div className="flex flex-col space-y-4">
							<Button
								onClick={() => {
									navigate("/login");
									setIsMenuOpen(false);
								}}
								className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full w-full mt-2 shadow-md hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
								Login
							</Button>
						</div>
					</div>
				)}
			</div>
		</header>
	);
}

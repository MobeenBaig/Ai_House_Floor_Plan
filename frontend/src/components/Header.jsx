"use client";

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Logo } from "./Logo";

export function Header() {
	const navigate = useNavigate();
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

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isScrolled
					? "bg-background/80 backdrop-blur-lg shadow-md"
					: "bg-transparent backdrop-blur-none shadow-none"
			}`}>
			<div className="container mx-auto px-6 py-3">
				<div className="flex items-center justify-between">
					{/* Logo */}
					<div
						className="flex items-center gap-2 cursor-pointer"
						onClick={() => navigate("/")}>
						<Logo size="small" />
					</div>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8">
						<div className="flex items-center gap-2">
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleTheme}
								className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full">
								{theme === "dark" ? (
									<Sun className="h-5 w-5" />
								) : (
									<Moon className="h-5 w-5" />
								)}
							</Button>
							<Button
								onClick={() => navigate("/login")}
								variant="outline"
								className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-6">
								Login
							</Button>
						</div>
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden flex items-center gap-2">
						<Button
							variant="ghost"
							size="icon"
							onClick={toggleTheme}
							className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full">
							{theme === "dark" ? (
								<Sun className="h-5 w-5" />
							) : (
								<Moon className="h-5 w-5" />
							)}
						</Button>
						<Button
							variant="ghost"
							size="icon"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="text-foreground/80 hover:text-foreground hover:bg-foreground/10">
							{isMenuOpen ? (
								<X className="h-6 w-6" />
							) : (
								<Menu className="h-6 w-6" />
							)}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className="md:hidden pt-4 pb-2">
						<nav className="flex flex-col space-y-4">
							<Link
								to="/"
								className="text-foreground/70 hover:text-foreground transition-colors py-2"
								onClick={() => setIsMenuOpen(false)}>
								Home
							</Link>
							<a
								href="#features"
								className="text-foreground/70 hover:text-foreground transition-colors py-2"
								onClick={() => setIsMenuOpen(false)}>
								Features
							</a>
							<a
								href="#how-it-works"
								className="text-foreground/70 hover:text-foreground transition-colors py-2"
								onClick={() => setIsMenuOpen(false)}>
								How It Works
							</a>
							<Button
								onClick={() => {
									navigate("/login");
									setIsMenuOpen(false);
								}}
								variant="outline"
								className="w-full border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full">
								Login
							</Button>
							<Button
								onClick={() => {
									navigate("/create");
									setIsMenuOpen(false);
								}}
								className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full w-full mt-2">
								Get Started
							</Button>
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}

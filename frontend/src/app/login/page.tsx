"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ErrorHighlight } from "@/components/ui/form-error";
import { Logo } from "@/components/Layout/Logo";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

// Add keyframes animation
const floatAnimation = `
@keyframes float {
  0% {
    transform: translateY(0) translateX(0);
  }
  25% {
    transform: translateY(-10px) translateX(10px);
  }
  50% {
    transform: translateY(0) translateX(20px);
  }
  75% {
    transform: translateY(10px) translateX(10px);
  }
  100% {
    transform: translateY(0) translateX(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.9;
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

@keyframes glow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(255, 255, 255, 0.3), 0 0 10px rgba(138, 75, 255, 0.2);
  }
  50% {
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.5), 0 0 20px rgba(138, 75, 255, 0.4);
  }
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}`;

const LoginPage: React.FC = () => {
	const { status } = useSession();
	const router = useRouter();
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [showPassword, setShowPassword] = useState<boolean>(false);
	const [rememberMe, setRememberMe] = useState<boolean>(false);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
	const [errorMsg, setErrorMsg] = useState<string>("");
	const [fieldErrors, setFieldErrors] = useState<{
		email: string;
		password: string;
	}>({
		email: "",
		password: "",
	});
	const [isGoogleHovered, setIsGoogleHovered] = useState<boolean>(false);

	// Add animation styles
	useEffect(() => {
		const styleElement = document.createElement("style");
		styleElement.textContent = floatAnimation;
		document.head.appendChild(styleElement);

		return () => {
			document.head.removeChild(styleElement);
		};
	}, []);

	// Load saved credentials on component mount
	useEffect(() => {
		const savedEmail = localStorage.getItem("rememberedEmail");
		const savedPassword = localStorage.getItem("rememberedPassword");
		const savedRememberMe = localStorage.getItem("rememberMe") === "true";

		if (savedRememberMe && savedEmail && savedPassword) {
			setEmail(savedEmail);
			setPassword(savedPassword);
			setRememberMe(true);
		}
	}, []);

	// Handle remember me checkbox changes
	useEffect(() => {
		if (!rememberMe) {
			// Clear saved credentials when remember me is unchecked
			localStorage.removeItem("rememberedEmail");
			localStorage.removeItem("rememberedPassword");
			localStorage.removeItem("rememberMe");
		}
	}, [rememberMe]);

	// Redirect to home if already authenticated
	useEffect(() => {
		if (status === "authenticated") {
			router.push("/");
		}
	}, [status, router]);

	// Show loading while checking session
	if (status === "loading") {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
			</div>
		);
	}

	// Don't render page if authenticated (fallback)
	if (status === "authenticated") {
		return null;
	}

	// Animation variants
	const pageVariants: Variants = {
		initial: {
			opacity: 0,
			x: 100,
		},
		animate: {
			opacity: 1,
			x: 0,
			transition: {
				type: "spring",
				stiffness: 100,
				damping: 20,
				when: "beforeChildren",
				staggerChildren: 0.1,
			},
		},
		exit: {
			opacity: 0,
			x: -100,
			transition: {
				duration: 0.3,
			},
		},
	};

	const itemVariants: Variants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 24 },
		},
	};

	// Google button animation variants
	const googleButtonVariants: Variants = {
		initial: {
			scale: 1,
			background: "rgba(255, 255, 255, 0.15)",
			y: 0,
		},
		hover: {
			scale: 1.03,
			background: "rgba(255, 255, 255, 0.25)",
			y: -3,
			transition: {
				scale: { type: "spring", stiffness: 400, damping: 10 },
				background: { duration: 0.2 },
				y: { type: "spring", stiffness: 400, damping: 15 },
			},
		},
		tap: {
			scale: 0.97,
			y: 0,
			transition: { type: "spring", stiffness: 400, damping: 10 },
		},
	};

	const validateEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setErrorMsg("");
		setFieldErrors({ email: "", password: "" });

		// Field validation
		let hasErrors = false;
		const errors = { email: "", password: "" };

		if (!email) {
			errors.email = "Email is required";
			hasErrors = true;
		} else if (!validateEmail(email)) {
			errors.email = "Please enter a valid email address";
			hasErrors = true;
		}

		if (!password) {
			errors.password = "Password is required";
			hasErrors = true;
		} else if (password.length < 6) {
			errors.password = "Password must be at least 6 characters";
			hasErrors = true;
		}

		if (hasErrors) {
			setFieldErrors(errors);
			return;
		}

		setIsLoading(true);

		try {
			const { signIn } = await import("next-auth/react");

			const result = await signIn("credentials", {
				email,
				password,
				redirect: false,
			});

			if (result?.error) {
				throw new Error("Invalid credentials");
			}

			if (result?.ok) {
				// Handle remember me functionality
				if (rememberMe && email && password) {
					localStorage.setItem("rememberedEmail", email);
					localStorage.setItem("rememberedPassword", password);
					localStorage.setItem("rememberMe", "true");
				} else {
					// Clear saved credentials if remember me is unchecked or credentials are empty
					localStorage.removeItem("rememberedEmail");
					localStorage.removeItem("rememberedPassword");
					localStorage.removeItem("rememberMe");
				}

				// Navigate to home page on success
				router.push("/");
				router.refresh(); // Refresh to update session
			}
		} catch (err: any) {
			setErrorMsg(err?.message ?? String(err));
		} finally {
			setIsLoading(false);
		}
	};

	const handleGoogleSignIn = async () => {
		setIsGoogleLoading(true);
		const { signIn } = await import("next-auth/react");

		try {
			await signIn("google", {
				callbackUrl: "/",
			});
		} catch (error) {
			setErrorMsg("Google signin failed");
			setIsGoogleLoading(false);
		}
	};

	return (
		<div className="min-h-screen w-full bg-background text-foreground overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>

			{/* Content container */}
			<AnimatePresence mode="wait">
				<motion.div
					key="login-page"
					className="w-full max-w-5xl min-h-[600px] z-10 flex flex-col md:flex-row items-stretch rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden mt-10 md:mt-[10px]"
					variants={pageVariants}
					initial="initial"
					animate="animate"
					exit="exit"
				>
					{/* Left side - Illustration */}
					<div className="w-full md:w-1/2 bg-gradient-to-br from-purple-500 to-cyan-500 dark:from-indigo-600 dark:to-purple-800 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-between relative order-1 md:order-1 min-h-[250px] sm:min-h-[300px] md:min-h-0">
						<div className="absolute inset-0 overflow-hidden">
							{/* Animated background elements */}
							<div className="absolute inset-0 opacity-20">
								<div
									className="absolute top-0 right-0 w-1/2 h-1/2 bg-pink-400 dark:bg-fuchsia-700 rounded-full filter blur-[120px] animate-pulse"
									style={{ animationDuration: "8s" }}
								></div>
								<div
									className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-400 dark:bg-blue-800 rounded-full filter blur-[120px] animate-pulse"
									style={{ animationDuration: "10s" }}
								></div>
								<div
									className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-400 dark:bg-cyan-800 rounded-full filter blur-[90px] animate-pulse"
									style={{
										animationDuration: "7s",
										animationDelay: "1s",
									}}
								></div>
							</div>

							{/* Grid overlay */}
							<div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-white/5 dark:from-black/20 dark:to-black/10 backdrop-blur-sm">
								<svg
									className="absolute inset-0 w-full h-full"
									viewBox="0 0 100 100"
									preserveAspectRatio="none"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<defs>
										<pattern
											id="grid"
											width="8"
											height="8"
											patternUnits="userSpaceOnUse"
										>
											<path
												d="M 8 0 L 0 0 0 8"
												fill="none"
												stroke="rgba(255,255,255,0.07)"
												strokeWidth="0.5"
											/>
										</pattern>
									</defs>
									<rect width="100" height="100" fill="url(#grid)" />
								</svg>
							</div>

							{/* Glowing orbs */}
							<div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-r from-white/20 to-cyan-300/20 dark:from-white/10 dark:to-purple-500/20 rounded-full filter blur-3xl -translate-y-1/4 translate-x-1/4" />
							<div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-white/20 to-purple-300/20 dark:from-white/10 dark:to-blue-500/20 rounded-full filter blur-3xl -translate-x-1/2" />

							{/* Floating particles */}
							<div className="absolute inset-0 overflow-hidden">
								{[...Array(6)].map((_, i) => (
									<div
										key={i}
										className="absolute rounded-full bg-white/30 dark:bg-white/20"
										style={{
											top: `${Math.random() * 100}%`,
											left: `${Math.random() * 100}%`,
											width: `${Math.random() * 6 + 2}px`,
											height: `${Math.random() * 6 + 2}px`,
											animation: `float ${Math.random() * 10 + 10}s linear infinite`,
											animationDelay: `${Math.random() * 5}s`,
										}}
									/>
								))}
							</div>
						</div>

						{/* Content */}
						<motion.div
							className="relative z-10"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2, duration: 0.5 }}
						>
							<div className="relative mb-4 sm:mb-8 overflow-visible">
								<div className="absolute -inset-1 bg-white/20 dark:bg-white/10 rounded-lg blur"></div>
								<Logo
									size="large"
									className="relative overflow-visible"
									text="text-3xl sm:text-4xl"
								/>
							</div>
							<h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 drop-shadow-md">
								Welcome back to FloorPlanAI
							</h1>
							<p className="text-white/90 dark:text-white/80 drop-shadow-sm text-xs sm:text-sm md:text-base">
								Sign in to access your custom floor plans and continue
								designing your dream home.
							</p>
						</motion.div>

						{/* Google sign-in button with enhanced animation */}
						<motion.div className="mt-4 sm:mt-8 relative z-10">
							<motion.button
								onClick={handleGoogleSignIn}
								disabled={isLoading || isGoogleLoading}
								className="w-full border border-white/30 dark:border-white/20 py-1 sm:py-2 rounded-xl flex items-center justify-center gap-2 sm:gap-3 h-10 sm:h-12 transition-all duration-300 backdrop-blur-sm shadow-lg shadow-black/5 text-sm sm:text-base overflow-hidden relative"
								variants={googleButtonVariants}
								initial="initial"
								whileHover="hover"
								whileTap="tap"
								onHoverStart={() => setIsGoogleHovered(true)}
								onHoverEnd={() => setIsGoogleHovered(false)}
								style={{
									backgroundSize: "200% 200%",
									backgroundImage:
										"linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.2), rgba(138,75,255,0.2), rgba(255,255,255,0.1))",
									animation: isGoogleHovered
										? "gradientShift 3s ease infinite, glow 1.5s ease-in-out infinite"
										: "none",
								}}
							>
								{/* Animated background */}
								<div
									className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 dark:from-white/5 dark:via-white/15 dark:to-white/5"
									style={{
										backgroundSize: "200% 100%",
										animation: isGoogleHovered
											? "shimmer 2s infinite linear"
											: "none",
										opacity: isGoogleHovered ? 1 : 0,
										transition: "opacity 0.3s ease",
									}}
								></div>

								{/* Google icon with enhanced animation */}
								<motion.div
									animate={
										isGoogleHovered
											? {
													rotate: [0, -5, 5, -5, 0],
													scale: [1, 1.1, 1, 1.1, 1],
												}
											: {}
									}
									transition={{ duration: 0.5, ease: "easeInOut" }}
									className="flex items-center justify-center relative"
								>
									<motion.div
										className="absolute inset-0 bg-white/20 rounded-full"
										initial={{ scale: 0, opacity: 0 }}
										animate={
											isGoogleHovered
												? { scale: 1.5, opacity: 0.5 }
												: { scale: 0, opacity: 0 }
										}
										transition={{ duration: 0.5 }}
									/>
									<svg
										className="h-4 w-4 sm:h-5 sm:w-5 relative z-10"
										viewBox="0 0 24 24"
									>
										<path
											d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
											fill="#4285F4"
										/>
										<path
											d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
											fill="#34A853"
										/>
										<path
											d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
											fill="#FBBC05"
										/>
										<path
											d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
											fill="#EA4335"
										/>
										<path d="M1 1h22v22H1z" fill="none" />
									</svg>
								</motion.div>

								{isGoogleLoading ? (
									<div className="flex items-center gap-2 text-white">
										<div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
										<span>Signing in...</span>
									</div>
								) : (
									<motion.span
										className="text-white font-medium relative"
										animate={
											isGoogleHovered
												? {
														scale: [1, 1.05, 1, 1.05, 1],
														x: [0, 2, 0, 2, 0],
													}
												: { scale: 1, x: 0 }
										}
										transition={{
											duration: 1,
											repeat: isGoogleHovered
												? Number.POSITIVE_INFINITY
												: 0,
											repeatType: "loop",
										}}
									>
										Continue with Google
										<motion.span
											className="absolute bottom-0 left-0 w-full h-0.5 bg-white/60"
											initial={{ scaleX: 0, originX: 0 }}
											animate={
												isGoogleHovered
													? { scaleX: 1 }
													: { scaleX: 0 }
											}
											transition={{ duration: 0.3 }}
										/>
									</motion.span>
								)}
							</motion.button>
						</motion.div>
					</div>

					{/* Right side - Form */}
					<div className="w-full md:w-1/2 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-l border-white/10 dark:border-white/10 p-6 sm:p-8 md:p-10 lg:p-12 relative overflow-hidden order-2 md:order-2">
						<motion.div
							className="max-w-md mx-auto relative z-10 flex flex-col justify-between h-full"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.5 }}
						>
							<div>
								<motion.div
									variants={itemVariants}
									className="text-center mb-6"
								>
									<h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
										Welcome back
									</h1>
									<p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
										Sign in to your account
									</p>
								</motion.div>

								<form onSubmit={handleSubmit}>
									<motion.div
										variants={itemVariants}
										className="space-y-4"
									>
										{/* Email field */}
										<div className="space-y-1 sm:space-y-2">
											<Label
												htmlFor="email"
												className="text-sm font-medium text-slate-700 dark:text-slate-300"
											>
												Email
											</Label>
											<ErrorHighlight
												isError={!!fieldErrors.email}
												errorMessage={fieldErrors.email}
												className="w-full"
											>
												<div className="relative">
													<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
													<Input
														id="email"
														type="email"
														value={email}
														onChange={(
															e: React.ChangeEvent<HTMLInputElement>
														) => {
															setEmail(e.target.value);
															if (fieldErrors.email)
																setFieldErrors({
																	...fieldErrors,
																	email: "",
																});
														}}
														placeholder="name@example.com"
														className={`pl-9 sm:pl-10 h-10 sm:h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-purple-500 ${
															fieldErrors.email
																? "border-2 border-red-500 dark:border-red-500/70"
																: ""
														}`}
													/>
												</div>
											</ErrorHighlight>
										</div>

										{/* Password field */}
										<div className="space-y-1">
											<div className="flex items-center justify-between">
												<Label
													htmlFor="password"
													className="text-sm font-medium text-slate-700 dark:text-slate-300"
												>
													Password
												</Label>
												{/* <span className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300 cursor-pointer">
													Forgot password?
												</span> */}
											</div>
											<div className="flex flex-row w-full items-top gap-2">
												<ErrorHighlight
													isError={!!fieldErrors.password}
													errorMessage={fieldErrors.password}
													className="flex-grow w-full"
												>
													<div className="relative">
														<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
														<Input
															id="password"
															type={
																showPassword
																	? "text"
																	: "password"
															}
															value={password}
															onChange={(
																e: React.ChangeEvent<HTMLInputElement>
															) => {
																setPassword(
																	e.target.value
																);
																if (fieldErrors.password)
																	setFieldErrors({
																		...fieldErrors,
																		password: "",
																	});
															}}
															placeholder="••••••••"
															className={`pl-9 sm:pl-10 pr-10 h-10 sm:h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-purple-500 ${
																fieldErrors.password
																	? "border-2 border-red-500 dark:border-red-500/70"
																	: ""
															}`}
														/>
													</div>
												</ErrorHighlight>
												<button
													type="button"
													className="text-black bg-purple-500/10 dark:text-white dark:bg-purple-500/10 p-2 sm:p-2.5 rounded hover:opacity-90 transition-colors h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center flex-shrink-0"
													onClick={() =>
														setShowPassword(!showPassword)
													}
												>
													{showPassword ? (
														<EyeOff className="h-4 sm:h-5 w-4 sm:w-5" />
													) : (
														<Eye className="h-4 sm:h-5 w-4 sm:w-5" />
													)}
												</button>
											</div>
										</div>

										{/* Remember me checkbox */}
										<div className="flex items-center space-x-2">
											<Checkbox
												id="remember"
												checked={rememberMe}
												onCheckedChange={(checked: boolean) =>
													setRememberMe(Boolean(checked))
												}
												className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
											/>
											<div className="flex items-center space-x-2">
												<Label
													htmlFor="remember"
													className="text-sm text-slate-600 dark:text-slate-400"
												>
													Remember me
												</Label>
												{rememberMe &&
													localStorage.getItem(
														"rememberedEmail"
													) && (
														<span className="text-xs text-green-600 dark:text-green-400 flex items-center">
															<svg
																className="w-3 h-3 mr-1"
																fill="currentColor"
																viewBox="0 0 20 20"
															>
																<path
																	fillRule="evenodd"
																	d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
																	clipRule="evenodd"
																/>
															</svg>
															Saved
														</span>
													)}
											</div>
										</div>
									</motion.div>

									{/* Error message */}
									{errorMsg && (
										<motion.div
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											className="mt-4 p-3 bg-red-500/20 text-red-400 text-sm rounded-lg"
										>
											{errorMsg}
										</motion.div>
									)}

									{/* Submit button */}
									<motion.div
										variants={itemVariants}
										className="mt-4 sm:mt-6"
									>
										<Button
											type="submit"
											className="w-full bg-purple-600 hover:bg-purple-700 text-white py-1 sm:py-2 rounded-xl flex items-center justify-center gap-1 sm:gap-2 h-10 sm:h-12 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
											disabled={isLoading}
										>
											{isLoading ? (
												<div className="flex items-center gap-1 sm:gap-2">
													<div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
													<span className="text-sm sm:text-base">
														Signing in...
													</span>
												</div>
											) : (
												<div className="flex items-center gap-1 sm:gap-2">
													<span className="text-sm sm:text-base">
														Sign in
													</span>
													<ArrowRight className="h-3 w-3 sm:h-4 " />
												</div>
											)}
										</Button>
									</motion.div>
								</form>
							</div>

							<motion.div
								variants={itemVariants}
								className="mt-4 sm:mt-8 text-center"
							>
								<div className="relative">
									<div className="relative flex justify-center">
										<span className="bg-transparent px-4 text-xs text-slate-500 dark:text-slate-400">
											Don&#39;t have an account?
										</span>
									</div>
								</div>

								<Button
									variant="link"
									onClick={() => router.push("/signup")}
									className="text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline"
								>
									Create an account
								</Button>
							</motion.div>
						</motion.div>
					</div>
				</motion.div>
			</AnimatePresence>
		</div>
	);
};

export default LoginPage;

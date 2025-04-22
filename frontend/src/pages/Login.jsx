"use client";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { Logo } from "../components/Logo";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { ErrorHighlight } from "../components/ui/form-error";

// Add this keyframes animation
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
`;

// Add this style tag to the component
export default function Login() {
	// Add this at the beginning of the component
	useEffect(() => {
		// Add the animation styles
		const styleElement = document.createElement("style");
		styleElement.textContent = floatAnimation;
		document.head.appendChild(styleElement);

		return () => {
			document.head.removeChild(styleElement);
		};
	}, []);

	const navigate = useNavigate();
	const location = useLocation();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");
	const [fieldErrors, setFieldErrors] = useState({
		email: "",
		password: "",
	});
	const [animationDirection, setAnimationDirection] = useState("right");

	// Set animation direction based on navigation
	useEffect(() => {
		if (location.state?.from === "signup") {
			setAnimationDirection("left");
		} else {
			setAnimationDirection("right");
		}
	}, [location]);

	const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

	const handleSubmit = async (e) => {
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

		// Simulate login
		setTimeout(() => {
			setIsLoading(false);
			navigate("/");
		}, 1500);
	};

	const handleGoogleSignIn = () => {
		setIsLoading(true);

		// Simulate Google sign-in
		setTimeout(() => {
			setIsLoading(false);
			navigate("/");
		}, 1500);
	};

	const navigateToSignup = () => {
		navigate("/signup", { state: { from: "login" } });
	};

	// Animation variants
	const pageVariants = {
		initial: {
			opacity: 0,
			x: animationDirection === "right" ? 100 : -100,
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
			x: animationDirection === "right" ? -100 : 100,
			transition: {
				duration: 0.3,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 24 },
		},
	};

	return (
		<div className="min-h-screen w-full bg-background text-foreground overflow-hidden">
			{/* Background elements - similar to FloorPlanCreator */}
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
					className="w-full max-w-5xl z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-stretch rounded-3xl shadow-2xl overflow-hidden"
					variants={pageVariants}
					initial="initial"
					animate="animate"
					exit="exit">
					{/* Left side - Illustration */}
					<div className="w-full md:w-1/2 bg-gradient-to-br from-purple-500 to-cyan-500 dark:from-indigo-600 dark:to-purple-800 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden hidden md:flex">
						<div className="absolute inset-0">
							{/* Animated background elements */}
							<div className="absolute inset-0 opacity-20">
								<div
									className="absolute top-0 right-0 w-1/2 h-1/2 bg-pink-400 dark:bg-fuchsia-700 rounded-full filter blur-[120px] animate-pulse"
									style={{ animationDuration: "8s" }}></div>
								<div
									className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-400 dark:bg-blue-800 rounded-full filter blur-[120px] animate-pulse"
									style={{ animationDuration: "10s" }}></div>
								<div
									className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-400 dark:bg-cyan-800 rounded-full filter blur-[90px] animate-pulse"
									style={{
										animationDuration: "7s",
										animationDelay: "1s",
									}}></div>
							</div>

							{/* Grid overlay */}
							<div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-white/5 dark:from-black/20 dark:to-black/10 backdrop-blur-sm">
								<svg
									className="absolute inset-0 w-full h-full"
									viewBox="0 0 100 100"
									preserveAspectRatio="none"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<defs>
										<pattern
											id="grid"
											width="8"
											height="8"
											patternUnits="userSpaceOnUse">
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
											animation: `float ${
												Math.random() * 10 + 10
											}s linear infinite`,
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
							transition={{ delay: 0.2, duration: 0.5 }}>
							<div className="relative mb-8">
								<div className="absolute -inset-1 bg-white/20 dark:bg-white/10 rounded-lg blur"></div>
								<Logo size="large" className="relative" text="text-4xl" />
							</div>
							<h1 className="text-4xl font-bold text-white mb-2 drop-shadow-md">
								Welcome back to FloorPlanAI
							</h1>
							<p className="text-white/90 dark:text-white/80 drop-shadow-sm">
								Sign in to access your custom floor plans and continue designing
								your dream home.
							</p>
						</motion.div>

						<motion.div
							className="relative z-10 space-y-4 pt-12"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4, duration: 0.5 }}>
							<div className="flex items-center gap-4 bg-white/10 dark:bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/20 dark:border-white/10 transition-colors duration-300">
								<div className="w-12 h-12 rounded-full bg-white/20 dark:bg-white/10 flex items-center justify-center shadow-inner">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-6 w-6 text-white"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="text-white font-medium">Instant Generation</h3>
									<p className="text-white/70 text-sm">
										Create floor plans in seconds
									</p>
								</div>
							</div>

							<div className="flex items-center gap-4 bg-white/10 dark:bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/20 dark:border-white/10 transition-colors duration-300">
								<div className="w-12 h-12 rounded-full bg-white/20 dark:bg-white/10 flex items-center justify-center shadow-inner">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-6 w-6 text-white"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="text-white font-medium">Multiple Designs</h3>
									<p className="text-white/70 text-sm">
										Compare different layout options
									</p>
								</div>
							</div>
						</motion.div>

						<motion.div className="mt-8" variants={itemVariants}>
							<Button
								type="button"
								onClick={handleGoogleSignIn}
								className="w-full bg-white/15 dark:bg-white/10 text-white border border-white/30 dark:border-white/20 py-2 rounded-xl flex items-center justify-center gap-3 h-12 transition-all duration-300 hover:bg-white/25 dark:hover:bg-white/15 backdrop-blur-sm shadow-lg shadow-black/5"
								disabled={isLoading}>
								<svg className="h-5 w-5" viewBox="0 0 24 24">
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
								<span>Continue with Google</span>
							</Button>
						</motion.div>
					</div>

					{/* Right side - Form */}
					<div className="w-full md:w-1/2 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-l border-white/10 dark:border-white/10 p-8 md:p-12 relative overflow-hidden">
						<motion.div
							className="max-w-md mx-auto relative z-10"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.5 }}>
							<div className="px-8 pb-8">
								<motion.div
									variants={itemVariants}
									className="text-center mb-6">
									<h1 className="text-2xl font-bold text-slate-900 dark:text-white">
										Welcome back
									</h1>
									<p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
										Sign in to your account
									</p>
								</motion.div>

								<form onSubmit={handleSubmit}>
									<motion.div variants={itemVariants} className="space-y-4">
										{/* Email field */}
										<div className="space-y-2">
											<Label
												htmlFor="email"
												className="text-sm font-medium text-slate-700 dark:text-slate-300">
												Email
											</Label>
											<ErrorHighlight
												isError={!!fieldErrors.email}
												errorMessage={fieldErrors.email}>
												<div className="relative">
													<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
													<Input
														id="email"
														type="email"
														value={email}
														onChange={(e) => {
															setEmail(e.target.value);
															if (fieldErrors.email)
																setFieldErrors({ ...fieldErrors, email: "" });
														}}
														placeholder="name@example.com"
														className={`pl-10 h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary ${
															fieldErrors.email
																? " border-2 border-red-500 dark:border-red-500/70"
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
													className="text-sm font-medium text-slate-700 dark:text-slate-300">
													Password
												</Label>
												<span
													to="/forgot-password"
													className="text-xs text-primary hover:text-primary/80 transition-colors">
													Forgot password?
												</span>
											</div>
											<div className="flex flex-row w-full items-top gap-2">
												<ErrorHighlight
													isError={!!fieldErrors.password}
													errorMessage={fieldErrors.password}
													className="flex-grow w-full">
													<div className="relative">
														<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
														<Input
															id="password"
															type={showPassword ? "text" : "password"}
															value={password}
															onChange={(e) => {
																setPassword(e.target.value);
																if (fieldErrors.password)
																	setFieldErrors({
																		...fieldErrors,
																		password: "",
																	});
															}}
															placeholder="••••••••"
															className={`pl-10 pr-10 h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary ${
																fieldErrors.password
																	? "border-red-500 dark:border-red-500/70"
																	: ""
															}`}
														/>
													</div>
												</ErrorHighlight>
												<button
													type="button"
													className="text-black bg-primary/10 dark:text-white dark:bg-primary/10 p-2.5 rounded hover:opacity-90 transition-colors h-11 w-11 flex items-center justify-center"
													onClick={() => setShowPassword(!showPassword)}>
													{showPassword ? (
														<EyeOff className="h-5 w-5" />
													) : (
														<Eye className="h-5 w-5" />
													)}
												</button>
											</div>
										</div>

										{/* Remember me checkbox */}
										<div className="flex items-center space-x-2">
											<Checkbox
												id="remember"
												checked={rememberMe}
												onCheckedChange={(checked) => setRememberMe(checked)}
												className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
											/>
											<Label
												htmlFor="remember"
												className="text-sm text-slate-600 dark:text-slate-400">
												Remember me
											</Label>
										</div>
									</motion.div>

									{/* Submit button */}
									<motion.div variants={itemVariants} className="mt-6">
										<Button
											type="submit"
											className="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-xl flex items-center justify-center gap-2 h-12 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
											disabled={isLoading}>
											{isLoading ? (
												<div className="flex items-center gap-2">
													<div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
													<span>Signing in...</span>
												</div>
											) : (
												<div className="flex items-center gap-2">
													<span>Sign in</span>
													<ArrowRight className="h-4 w-4" />
												</div>
											)}
										</Button>
									</motion.div>
								</form>

								{/* General error message */}
								{errorMsg && (
									<ErrorMessage
										message={errorMsg}
										className="mt-4"
										onDismiss={() => setErrorMsg("")}
									/>
								)}

								<motion.div
									variants={itemVariants}
									className="mt-8 text-center">
									<div className="relative">
										<div className="absolute inset-0 flex items-center">
											<div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
										</div>
										<div className="relative flex justify-center">
											<span className="bg-white dark:bg-slate-800 px-4 text-xs text-slate-500 dark:text-slate-400">
												Don't have an account?
											</span>
										</div>
									</div>

									<Link
										to="/signup"
										className="mt-4 inline-block text-sm text-primary font-medium hover:underline">
										Create an account
									</Link>
								</motion.div>
							</div>
						</motion.div>
					</div>
				</motion.div>
			</AnimatePresence>
		</div>
	);
}

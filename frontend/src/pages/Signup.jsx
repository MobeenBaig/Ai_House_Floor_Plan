"use client";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Logo } from "../components/Logo";
import {
	Mail,
	User,
	Lock,
	Eye,
	EyeOff,
	ArrowRight,
	Check,
	ChevronLeft,
} from "lucide-react";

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
export default function Signup() {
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
	const [formData, setFormData] = useState({
		fullName: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [currentStep, setCurrentStep] = useState(1);
	const totalSteps = 2;
	const [fieldErrors, setFieldErrors] = useState({
		fullName: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [animationDirection, setAnimationDirection] = useState("left");

	// Set animation direction based on navigation
	useEffect(() => {
		if (location.state?.from === "login") {
			setAnimationDirection("right");
		} else {
			setAnimationDirection("left");
		}
	}, [location]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));

		// Clear error when typing
		if (fieldErrors[name]) {
			setFieldErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const validateStep = (step) => {
		const errors = {};
		let isValid = true;

		if (step === 1) {
			if (!formData.fullName.trim()) {
				errors.fullName = "Full name is required";
				isValid = false;
			}

			if (!formData.email.trim()) {
				errors.email = "Email is required";
				isValid = false;
			} else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
				errors.email = "Please enter a valid email address";
				isValid = false;
			}
		}

		if (step === 2) {
			if (!formData.password) {
				errors.password = "Password is required";
				isValid = false;
			} else if (formData.password.length < 6) {
				errors.password = "Password must be at least 6 characters";
				isValid = false;
			}

			if (!formData.confirmPassword) {
				errors.confirmPassword = "Please confirm your password";
				isValid = false;
			} else if (formData.password !== formData.confirmPassword) {
				errors.confirmPassword = "Passwords do not match";
				isValid = false;
			}
		}

		setFieldErrors(errors);
		return isValid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (currentStep < totalSteps) {
			if (validateStep(currentStep)) {
				setCurrentStep(currentStep + 1);
			}
			return;
		}

		if (!validateStep(currentStep)) {
			return;
		}

		setIsLoading(true);

		// Simulate signup
		setTimeout(() => {
			setIsLoading(false);
			navigate("/login", { state: { from: "signup" } });
		}, 1500);
	};

	const handleGoogleSignUp = () => {
		setIsLoading(true);

		// Simulate Google sign-up
		setTimeout(() => {
			setIsLoading(false);
			navigate("/");
		}, 1500);
	};

	const goBack = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
		} else {
			navigate("/login", { state: { from: "signup" } });
		}
	};

	const navigateToLogin = () => {
		navigate("/login", { state: { from: "signup" } });
	};

	// Calculate password strength
	const calculatePasswordStrength = (password) => {
		if (!password) return 0;
		let strength = 0;

		// Length check
		if (password.length >= 6) strength += 25;

		// Contains uppercase
		if (/[A-Z]/.test(password)) strength += 25;

		// Contains number
		if (/[0-9]/.test(password)) strength += 25;

		// Contains special char
		if (/[^A-Za-z0-9]/.test(password)) strength += 25;

		return strength;
	};

	const passwordStrength = calculatePasswordStrength(formData.password);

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

	const stepVariants = {
		hidden: { x: 50, opacity: 0 },
		visible: {
			x: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 24 },
		},
		exit: {
			x: -50,
			opacity: 0,
			transition: { duration: 0.2 },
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
					key="signup-page"
					className="w-full max-w-5xl z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-stretch rounded-3xl shadow-2xl overflow-hidden"
					variants={pageVariants}
					initial="initial"
					animate="animate"
					exit="exit">
					{/* Left side - Form */}
					<div className="w-full md:w-1/2 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-r border-white/10 dark:border-white/10 p-8 md:p-12 order-2 md:order-1 relative overflow-hidden">
						<motion.div
							className="max-w-md mx-auto relative z-10"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.5 }}>
							<div className="md:hidden mb-8">
								<Logo size="default" />
							</div>

							<motion.div variants={itemVariants} className="mb-8">
								<h2 className="text-3xl font-bold text-foreground">
									{currentStep === 1 ? "Create account" : "Set up password"}
								</h2>
								<p className="text-foreground/70 mt-2">
									{currentStep === 1 ? (
										<>
											Already have an account?{" "}
											<a
												className="text-purple-400 hover:text-purple-300 hover:underline font-medium cursor-pointer"
												onClick={navigateToLogin}>
												Sign in
											</a>
										</>
									) : (
										"Choose a secure password for your account"
									)}
								</p>
							</motion.div>

							<div className="md:hidden">
								<motion.div variants={itemVariants} className="mb-8">
									<Button
										type="button"
										onClick={handleGoogleSignUp}
										className="w-full bg-white/10 dark:bg-white/10 text-foreground border border-white/20 dark:border-white/20 py-2 rounded-xl flex items-center justify-center gap-3 h-12 transition-all duration-300 hover:bg-white/15 dark:hover:bg-white/15 shadow-sm"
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

								<motion.div variants={itemVariants} className="relative my-8">
									<div className="absolute inset-0 flex items-center">
										<div className="w-full border-t border-white/10 dark:border-white/10"></div>
									</div>
									<div className="relative flex justify-center">
										<span className="bg-transparent px-4 text-sm text-foreground/70">
											or continue with email
										</span>
									</div>
								</motion.div>
							</div>

							<form onSubmit={handleSubmit}>
								<AnimatePresence mode="wait">
									{currentStep === 1 && (
										<motion.div
											key="step1"
											variants={stepVariants}
											initial="hidden"
											animate="visible"
											exit="exit"
											className="space-y-6">
											<div className="space-y-2">
												<Label
													htmlFor="fullName"
													className="text-sm font-medium text-foreground/90">
													Full Name
												</Label>
												<div className="relative">
													<User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
													<Input
														id="fullName"
														name="fullName"
														value={formData.fullName}
														onChange={handleChange}
														placeholder="John Doe"
														className={`pl-10 h-12 rounded-xl border-white/10 dark:border-white/10 bg-white/10 dark:bg-white/10 text-foreground focus:ring-purple-500 ${
															fieldErrors.fullName
																? "border-red-500 dark:border-red-500/70"
																: ""
														}`}
													/>
												</div>
												{fieldErrors.fullName && (
													<p className="text-sm text-red-400">
														{fieldErrors.fullName}
													</p>
												)}
											</div>

											<div className="space-y-2">
												<Label
													htmlFor="email"
													className="text-sm font-medium text-foreground/90">
													Email
												</Label>
												<div className="relative">
													<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
													<Input
														id="email"
														name="email"
														type="email"
														value={formData.email}
														onChange={handleChange}
														placeholder="name@example.com"
														className={`pl-10 h-12 rounded-xl border-white/10 dark:border-white/10 bg-white/10 dark:bg-white/10 text-foreground focus:ring-purple-500 ${
															fieldErrors.email
																? "border-red-500 dark:border-red-500/70"
																: ""
														}`}
													/>
												</div>
												{fieldErrors.email && (
													<p className="text-sm text-red-400">
														{fieldErrors.email}
													</p>
												)}
											</div>
										</motion.div>
									)}

									{currentStep === 2 && (
										<motion.div
											key="step2"
											variants={stepVariants}
											initial="hidden"
											animate="visible"
											exit="exit"
											className="space-y-6">
											<div className="space-y-2">
												<Label
													htmlFor="password"
													className="text-sm font-medium text-foreground/90">
													Password
												</Label>
												<div className="relative">
													<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
													<Input
														id="password"
														name="password"
														type={showPassword ? "text" : "password"}
														value={formData.password}
														onChange={handleChange}
														placeholder="••••••••"
														className={`pl-10 pr-10 h-12 rounded-xl border-white/10 dark:border-white/10 bg-white/10 dark:bg-white/10 text-foreground focus:ring-purple-500 ${
															fieldErrors.password
																? "border-red-500 dark:border-red-500/70"
																: ""
														}`}
													/>
													<button
														type="button"
														className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground/80"
														onClick={() => setShowPassword(!showPassword)}>
														{showPassword ? (
															<EyeOff className="h-5 w-5" />
														) : (
															<Eye className="h-5 w-5" />
														)}
													</button>
												</div>
												{fieldErrors.password && (
													<p className="text-sm text-red-400">
														{fieldErrors.password}
													</p>
												)}
											</div>

											<div className="space-y-2">
												<Label
													htmlFor="confirmPassword"
													className="text-sm font-medium text-foreground/90">
													Confirm Password
												</Label>
												<div className="relative">
													<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
													<Input
														id="confirmPassword"
														name="confirmPassword"
														type={showConfirmPassword ? "text" : "password"}
														value={formData.confirmPassword}
														onChange={handleChange}
														placeholder="••••••••"
														className={`pl-10 pr-10 h-12 rounded-xl border-white/10 dark:border-white/10 bg-white/10 dark:bg-white/10 text-foreground focus:ring-purple-500 ${
															fieldErrors.confirmPassword
																? "border-red-500 dark:border-red-500/70"
																: ""
														}`}
													/>
													<button
														type="button"
														className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground/80"
														onClick={() =>
															setShowConfirmPassword(!showConfirmPassword)
														}>
														{showConfirmPassword ? (
															<EyeOff className="h-5 w-5" />
														) : (
															<Eye className="h-5 w-5" />
														)}
													</button>
												</div>
												{fieldErrors.confirmPassword && (
													<p className="text-sm text-red-400">
														{fieldErrors.confirmPassword}
													</p>
												)}
											</div>

											<div className="space-y-2">
												<div className="flex items-center justify-between">
													<p className="text-sm font-medium text-foreground/90">
														Password Strength
													</p>
													<span className="text-xs font-medium text-foreground/70">
														{passwordStrength <= 25
															? "Weak"
															: passwordStrength <= 50
															? "Fair"
															: passwordStrength <= 75
															? "Good"
															: "Strong"}
													</span>
												</div>
												<div className="bg-white/5 dark:bg-white/5 h-2 rounded-full overflow-hidden">
													<div
														className={`h-full rounded-full ${
															passwordStrength <= 25
																? "bg-red-500"
																: passwordStrength <= 50
																? "bg-yellow-500"
																: passwordStrength <= 75
																? "bg-green-500"
																: "bg-gradient-to-r from-purple-500 to-cyan-500"
														}`}
														style={{ width: `${passwordStrength}%` }}></div>
												</div>
												<div className="flex flex-wrap gap-2 mt-1">
													<div className="flex items-center gap-1 text-xs text-foreground/70">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																formData.password.length >= 6
																	? "text-green-500"
																	: "text-foreground/40"
															}`}
														/>
														<span>At least 6 characters</span>
													</div>
													<div className="flex items-center gap-1 text-xs text-foreground/70">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																/[A-Z]/.test(formData.password)
																	? "text-green-500"
																	: "text-foreground/40"
															}`}
														/>
														<span>Uppercase</span>
													</div>
													<div className="flex items-center gap-1 text-xs text-foreground/70">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																/[0-9]/.test(formData.password)
																	? "text-green-500"
																	: "text-foreground/40"
															}`}
														/>
														<span>Number</span>
													</div>
												</div>
											</div>
										</motion.div>
									)}
								</AnimatePresence>

								<motion.div variants={itemVariants} className="mt-8 flex gap-3">
									<Button
										type="button"
										onClick={goBack}
										className="flex-1 bg-white/10 dark:bg-white/10 text-foreground border border-white/20 dark:border-white/20 py-2 rounded-xl flex items-center justify-center gap-2 h-12 transition-all duration-300 hover:bg-white/15 dark:hover:bg-white/15">
										<ChevronLeft className="h-4 w-4" />
										<span>{currentStep > 1 ? "Back" : "Sign in instead"}</span>
									</Button>
									<Button
										type="submit"
										className="flex-1 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white py-2 rounded-xl flex items-center justify-center gap-2 h-12 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
										disabled={isLoading}>
										{isLoading ? (
											<div className="flex items-center gap-2">
												<div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
												<span>Processing...</span>
											</div>
										) : (
											<div className="flex items-center gap-2">
												<span>
													{currentStep < totalSteps
														? "Continue"
														: "Create account"}
												</span>
												<ArrowRight className="h-4 w-4" />
											</div>
										)}
									</Button>
								</motion.div>
							</form>
						</motion.div>
					</div>

					{/* Right side - Illustration */}
					<div className="w-full md:w-1/2 bg-gradient-to-br from-purple-500 to-cyan-500 dark:from-indigo-600 dark:to-purple-800 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden order-1 md:order-2">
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
								Join FloorPlanAI today
							</h1>
							<p className="text-white/90 dark:text-white/80 drop-shadow-sm">
								Create your account to start designing your dream home with our
								AI-powered floor plan generator.
							</p>
						</motion.div>

						<motion.div
							className="relative z-10 space-y-4 mt-8"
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
									<h3 className="text-white font-medium">
										Free to get started
									</h3>
									<p className="text-white/70 text-sm">
										Create your first floor plan for free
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
											d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="text-white font-medium">Secure by design</h3>
									<p className="text-white/70 text-sm">
										Your data is always protected
									</p>
								</div>
							</div>
						</motion.div>

						<motion.div className="mt-8" variants={itemVariants}>
							<Button
								type="button"
								onClick={handleGoogleSignUp}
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
				</motion.div>
			</AnimatePresence>
		</div>
	);
}

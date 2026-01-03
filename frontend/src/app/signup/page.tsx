"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorHighlight } from "@/components/ui/form-error";
import { Logo } from "@/components/Layout/Logo";
import { Mail, User, Lock, Eye, EyeOff, ArrowRight, Check } from "lucide-react";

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
}
`;

// Add TypeScript interfaces
interface FormData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
}

interface FieldErrors {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
}

// Add this style tag to the component
export default function Signup() {
	const { status } = useSession();
	const router = useRouter();
	const [formData, setFormData] = useState<FormData>({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isGoogleLoading, setIsGoogleLoading] = useState(false);
	const [currentStep, setCurrentStep] = useState(1);
	const totalSteps = 2;
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [errorMsg, setErrorMsg] = useState("");
	const [animationDirection, setAnimationDirection] = useState("left");
	const [isGoogleHovered, setIsGoogleHovered] = useState(false);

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

	// Set default animation direction
	useEffect(() => {
		setAnimationDirection("left");
	}, []);

	// Redirect if already logged in
	useEffect(() => {
		if (status === "authenticated") {
			router.push("/");
		}
	}, [status, router]);

	// Check if passwords match whenever either password field changes
	useEffect(() => {
		if (currentStep === 2 && formData.confirmPassword) {
			if (formData.password !== formData.confirmPassword) {
				setFieldErrors((prev) => ({
					...prev,
					confirmPassword: "Passwords do not match",
				}));
			} else {
				setFieldErrors((prev) => ({
					...prev,
					confirmPassword: "",
				}));
			}
		}
	}, [formData.password, formData.confirmPassword, currentStep]);

	// Show loading while checking session
	if (status === "loading") {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
			</div>
		);
	}

	// Don't render page if authenticated
	if (status === "authenticated") {
		return null;
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));

		// Clear error when typing (except for confirmPassword which is handled by the useEffect)
		if (fieldErrors[name as keyof FieldErrors] && name !== "confirmPassword") {
			setFieldErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const validateStep = (step: number) => {
		const errors: Partial<FieldErrors> = {};
		let isValid = true;

		if (step === 1) {
			// Trim inputs for validation
			const trimmedFirstName = formData.firstName.trim();
			const trimmedLastName = formData.lastName.trim();
			const trimmedEmail = formData.email.trim().toLowerCase();

			if (!trimmedFirstName) {
				errors.firstName = "First name is required";
				isValid = false;
			} else if (trimmedFirstName.length < 2) {
				errors.firstName = "First name must be at least 2 characters long";
				isValid = false;
			}

			if (!trimmedLastName) {
				errors.lastName = "Last name is required";
				isValid = false;
			} else if (trimmedLastName.length < 2) {
				errors.lastName = "Last name must be at least 2 characters long";
				isValid = false;
			}

			if (!trimmedEmail) {
				errors.email = "Email is required";
				isValid = false;
			} else if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
				errors.email = "Please enter a valid email address";
				isValid = false;
			}
		}

		if (step === 2) {
			const trimmedPassword = formData.password.trim();

			if (!formData.password) {
				errors.password = "Password is required";
				isValid = false;
			} else if (trimmedPassword.length < 6) {
				errors.password = "Password must be at least 6 characters long";
				isValid = false;
			} else {
				// Check that password has sufficient non-whitespace characters
				const nonWhitespaceChars = trimmedPassword.replace(/\s/g, "").length;
				if (nonWhitespaceChars < 6) {
					errors.password =
						"Password must contain at least 6 non-whitespace characters";
					isValid = false;
				}
			}

			if (/^\s+$/.test(formData.password)) {
				errors.password =
					"Password cannot contain only spaces or whitespace characters";
				isValid = false;
			} else {
				// Check for common weak passwords
				const weakPasswords = [
					"password",
					"12345678",
					"qwerty",
					"abc123",
					"password123",
				];
				if (weakPasswords.includes(trimmedPassword.toLowerCase())) {
					errors.password =
						"Password is too weak. Please choose a stronger password";
					isValid = false;
				}
			}

			if (!formData.confirmPassword) {
				errors.confirmPassword = "Please confirm your password";
				isValid = false;
			} else if (formData.password !== formData.confirmPassword) {
				errors.confirmPassword = "Passwords do not match";
				isValid = false;
			}
		}

		setFieldErrors((prev) => ({ ...prev, ...errors }));
		return isValid;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setErrorMsg("");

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

		try {
			const res = await fetch("/api/auth/signup", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					firstName: formData.firstName,
					lastName: formData.lastName,
					email: formData.email,
					password: formData.password,
				}),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Signup failed");
			}

			// On success, redirect to login
			router.push("/login");
		} catch (err) {
			setErrorMsg((err as Error).message);
		} finally {
			setIsLoading(false);
		}
	};

	const handleGoogleSignUp = async () => {
		setIsGoogleLoading(true);
		const { signIn } = await import("next-auth/react");

		try {
			await signIn("google", {
				callbackUrl: "/",
			});
		} catch (error) {
			setErrorMsg("Google signup failed");
			setIsGoogleLoading(false);
		}
	};

	const goBack = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
		} else {
			router.push("/login");
		}
	};

	const navigateToLogin = () => {
		router.push("/login");
	};

	// Calculate password strength
	const calculatePasswordStrength = (password: string) => {
		if (!password) return 0;

		const nonWhitespaceChars = password.replace(/\s/g, "").length;
		if (nonWhitespaceChars < 6) return 0;

		let strength = 0;

		// Length check (6+ non-whitespace characters)
		if (nonWhitespaceChars >= 6) strength += 20;

		// Contains uppercase
		if (/[A-Z]/.test(password)) strength += 20;

		// Contains lowercase
		if (/[a-z]/.test(password)) strength += 20;

		// Contains number
		if (/[0-9]/.test(password)) strength += 20;

		// Contains special char
		if (/[^A-Za-z0-9]/.test(password)) strength += 20;

		return strength;
	};

	const passwordStrength = calculatePasswordStrength(formData.password);

	// Animation variants with proper TypeScript types
	const pageVariants: Variants = {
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

	const itemVariants: Variants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 24 },
		},
	};

	const stepVariants: Variants = {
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

	return (
		<div className="min-h-screen w-full bg-background text-foreground overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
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
					className="w-full max-w-5xl min-h-[600px] z-10 flex flex-col md:flex-row items-stretch rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden mt-10 md:mt-[10px]"
					variants={pageVariants}
					initial="initial"
					animate="animate"
					exit="exit"
				>
					{/* Left side - Form */}
					<div className="w-full md:w-1/2 bg-white/5 dark:bg-white/5 backdrop-blur-xl border-r border-white/10 dark:border-white/10 p-6 sm:p-8 md:p-10 lg:p-12 order-2 md:order-1 relative">
						<motion.div
							className="max-w-md mx-auto relative z-10 flex flex-col justify-between h-full"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.5 }}
						>
							{/* Form content */}
							<div className="">
								<motion.div
									variants={itemVariants}
									className="mb-4 sm:mb-6"
								>
									<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
										<div>
											<h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
												{currentStep === 1
													? "Create your account"
													: "Set up your password"}
											</h1>
											<p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
												{currentStep === 1
													? "Enter your details to get started"
													: "Choose a secure password for your account"}
											</p>
										</div>
										<div className="flex items-center gap-1 mt-2 sm:mt-0">
											{Array.from({ length: totalSteps }).map(
												(_, index) => (
													<div
														key={index}
														className={`h-2 w-6 sm:w-8 rounded-full transition-colors duration-300 ${
															index + 1 <= currentStep
																? "bg-purple-600"
																: "bg-slate-200 dark:bg-slate-700"
														}`}
													></div>
												)
											)}
										</div>
									</div>
								</motion.div>

								<form onSubmit={handleSubmit}>
									{currentStep === 1 && (
										<motion.div
											variants={stepVariants}
											initial="hidden"
											animate="visible"
											exit="exit"
											className="space-y-2"
										>
											<div className="gap-4">
												<div className="space-y-1 sm:space-y-2">
													<Label
														htmlFor="firstName"
														className="text-sm font-medium text-slate-700 dark:text-slate-300"
													>
														First Name
													</Label>
													<ErrorHighlight
														isError={!!fieldErrors.firstName}
														errorMessage={
															fieldErrors.firstName
														}
														className=""
													>
														<div className="relative">
															<User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
															<Input
																id="firstName"
																name="firstName"
																value={formData.firstName}
																onChange={handleChange}
																className={`pl-9 sm:pl-10 h-10 sm:h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-purple-500 ${
																	fieldErrors.firstName
																		? "border-2 border-red-500 dark:border-red-500/70"
																		: ""
																}`}
															/>
														</div>
													</ErrorHighlight>
												</div>
											</div>
											<div className="gap-4">
												<div className="space-y-1 sm:space-y-2">
													<Label
														htmlFor="lastName"
														className="text-sm font-medium text-slate-700 dark:text-slate-300"
													>
														Last Name
													</Label>
													<ErrorHighlight
														isError={!!fieldErrors.lastName}
														errorMessage={
															fieldErrors.lastName
														}
														className=""
													>
														<div className="relative">
															<User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
															<Input
																id="lastName"
																name="lastName"
																value={formData.lastName}
																onChange={handleChange}
																className={`pl-9 sm:pl-10 h-10 sm:h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-purple-500 ${
																	fieldErrors.lastName
																		? "border-2 border-red-500 dark:border-red-500/70"
																		: ""
																}`}
															/>
														</div>
													</ErrorHighlight>
												</div>
											</div>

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
													className="mt-1"
												>
													<div className="relative">
														<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
														<Input
															id="email"
															name="email"
															type="email"
															value={formData.email}
															onChange={handleChange}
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
										</motion.div>
									)}

									{currentStep === 2 && (
										<motion.div
											variants={stepVariants}
											initial="hidden"
											animate="visible"
											exit="exit"
											className="space-y-3 sm:space-y-4"
										>
											<div className="space-y-1 sm:space-y-2">
												<Label
													htmlFor="password"
													className="text-sm font-medium text-slate-700 dark:text-slate-300"
												>
													Password
												</Label>
												<div className="flex flex-row w-full items-top gap-2">
													<ErrorHighlight
														isError={!!fieldErrors.password}
														errorMessage={
															fieldErrors.password
														}
														className="flex-grow w-full"
													>
														<div className="relative">
															<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
															<Input
																id="password"
																name="password"
																type={
																	showPassword
																		? "text"
																		: "password"
																}
																value={formData.password}
																onChange={handleChange}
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

											<div className="space-y-1 sm:space-y-2">
												<p className="text-sm font-medium text-slate-700 dark:text-slate-300">
													Password Strength
												</p>
												<div className="bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
													<div
														className="bg-purple-600 h-full rounded-full"
														style={{
															width: `${passwordStrength}%`,
														}}
													></div>
												</div>
												<div className="flex flex-wrap gap-2 mt-1">
													<div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																formData.password.replace(
																	/\s/g,
																	""
																).length >= 6
																	? "text-green-500"
																	: "text-slate-400"
															}`}
														/>
														<span>Length</span>
													</div>
													<div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																/[A-Z]/.test(
																	formData.password
																)
																	? "text-green-500"
																	: "text-slate-400"
															}`}
														/>
														<span>Uppercase</span>
													</div>
													<div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																/[0-9]/.test(
																	formData.password
																)
																	? "text-green-500"
																	: "text-slate-400"
															}`}
														/>
														<span>Number</span>
													</div>
													<div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
														<Check
															className={`h-3 w-3 ${
																formData.password &&
																/[!@#$%^&*(),.?":{}|<>]/.test(
																	formData.password
																)
																	? "text-green-500"
																	: "text-slate-400"
															}`}
														/>
														<span>Special</span>
													</div>
												</div>
											</div>

											<div className="space-y-1 sm:space-y-2">
												<Label
													htmlFor="confirmPassword"
													className="text-sm font-medium text-slate-700 dark:text-slate-300"
												>
													Confirm Password
												</Label>
												<div className="flex flex-row w-full items-top gap-2">
													<ErrorHighlight
														isError={
															!!fieldErrors.confirmPassword
														}
														errorMessage={
															fieldErrors.confirmPassword
														}
														className="flex-grow w-full"
													>
														<div className="relative">
															<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
															<Input
																id="confirmPassword"
																name="confirmPassword"
																type={
																	showConfirmPassword
																		? "text"
																		: "password"
																}
																value={
																	formData.confirmPassword
																}
																onChange={handleChange}
																placeholder="••••••••"
																className={`pl-9 sm:pl-10 pr-10 h-10 sm:h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-purple-500 ${
																	fieldErrors.confirmPassword
																		? "border-2 border-red-500 dark:border-red-500/70"
																		: ""
																}`}
															/>
															{formData.confirmPassword &&
																formData.password ===
																	formData.confirmPassword && (
																	<div className="absolute right-3 top-1/2 -translate-y-1/2">
																		<Check className="h-4 sm:h-5 w-4 sm:w-5 text-green-500" />
																	</div>
																)}
														</div>
													</ErrorHighlight>
													<button
														type="button"
														className="text-black bg-purple-500/10 dark:text-white dark:bg-purple-500/10 p-2 sm:p-2.5 rounded hover:opacity-90 transition-colors h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center flex-shrink-0"
														onClick={() =>
															setShowConfirmPassword(
																!showConfirmPassword
															)
														}
													>
														{showConfirmPassword ? (
															<EyeOff className="h-4 sm:h-5 w-4 sm:w-5" />
														) : (
															<Eye className="h-4 sm:h-5 w-4 sm:w-5" />
														)}
													</button>
												</div>
											</div>
										</motion.div>
									)}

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

									<motion.div
										variants={itemVariants}
										className="mt-4 sm:mt-6 flex gap-2 sm:gap-3"
									>
										{currentStep > 1 && (
											<Button
												type="button"
												onClick={goBack}
												className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white py-1 sm:py-2 rounded-xl flex items-center justify-center gap-1 sm:gap-2 h-10 sm:h-12 transition-all duration-300"
											>
												Back
											</Button>
										)}
										<Button
											type="submit"
											className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-1 sm:py-2 rounded-xl flex items-center justify-center gap-1 sm:gap-2 h-10 sm:h-12 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
											disabled={isLoading}
										>
											{isLoading ? (
												<div className="flex items-center gap-1 sm:gap-2">
													<div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
													<span className="text-sm sm:text-base">
														Creating account...
													</span>
												</div>
											) : (
												<div className="flex items-center gap-1 sm:gap-2">
													<span className="text-sm sm:text-base">
														{currentStep < totalSteps
															? "Continue"
															: "Create account"}
													</span>
													<ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
												</div>
											)}
										</Button>
									</motion.div>
								</form>
							</div>

							<motion.div
								variants={itemVariants}
								className="mt-4 text-center"
							>
								<div className="relative">
									<div className="relative flex justify-center">
										<span className="bg-transparent px-4 text-xs text-slate-500 dark:text-slate-400">
											Already have an account?
										</span>
									</div>
								</div>

								<Link
									href="/login"
									className="mt-2 inline-block text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline"
									onClick={(e) => {
										e.preventDefault();
										navigateToLogin();
									}}
								>
									Sign in
								</Link>
							</motion.div>
						</motion.div>
					</div>

					{/* Right side - Illustration */}
					<div className="w-full md:w-1/2 bg-gradient-to-br from-purple-500 to-cyan-500 dark:from-indigo-600 dark:to-purple-800 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-between relative order-1 md:order-2 min-h-[300px] sm:min-h-[400px] md:min-h-0">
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
							<h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">
								Join FloorPlanAI today
							</h1>
							<p className="text-white/90 dark:text-white/80 drop-shadow-sm text-sm sm:text-base">
								Create your account to start designing your dream home
								with our AI-powered floor plan generator.
							</p>
						</motion.div>

						{/* Google sign-up button - show on first step only */}
						<motion.div className="mt-4 sm:mt-8 relative z-10">
							<motion.button
								onClick={handleGoogleSignUp}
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
										<span>Signing up...</span>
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
				</motion.div>
			</AnimatePresence>
		</div>
	);
}

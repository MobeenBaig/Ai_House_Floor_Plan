"use client";

import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Layout/Logo";
import {
	ArrowRight,
	Check,
	ChevronRight,
	Clock,
	Layers,
	Sparkles,
	Zap,
} from "lucide-react";
import Image from "next/image";

const HomePage = () => {
	const router = useRouter();
	const scrollRef = useRef<HTMLDivElement>(null);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Animation variants - modern with proper animations
	const fadeInUp: Variants = {
		hidden: { opacity: 0, y: 60 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const staggerContainer: Variants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.15,
				delayChildren: 0.2,
			},
		},
	};

	const scaleIn: Variants = {
		hidden: { opacity: 0, scale: 0.8 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const slideInLeft: Variants = {
		hidden: { opacity: 0, x: -100 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const slideInRight: Variants = {
		hidden: { opacity: 0, x: 100 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const floatingAnimation: Variants = {
		initial: { y: 0 },
		animate: {
			y: [0, -10, 0],
			transition: {
				duration: 3,
				ease: "easeInOut",
				repeat: Number.POSITIVE_INFINITY,
			},
		},
	};

	// Smooth scrolling function
	const scrollToSection = (sectionId: string) => {
		const section = document.getElementById(sectionId);
		if (section) {
			section.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	};

	return (
		<div
			className="min-h-screen px-4 sm:px-8 lg:px-20 bg-background text-foreground overflow-x-hidden"
			ref={scrollRef}
		>
			{/* Background elements - static */}
			<div className="fixed inset-0 z-0">
				<motion.div
					className="absolute top-0 right-0 w-1/2 sm:w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[100px] sm:blur-[150px] opacity-20 dark:opacity-20"
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 0.2, scale: 1 }}
					transition={{ duration: 1.5, ease: "easeOut" }}
				/>
				<motion.div
					className="absolute bottom-0 left-0 w-3/4 sm:w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[100px] sm:blur-[150px] opacity-10 dark:opacity-10"
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 0.1, scale: 1 }}
					transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
				/>
				<motion.div
					className="absolute top-1/3 left-1/4 w-1/3 sm:w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[80px] sm:blur-[120px] opacity-10 dark:opacity-10"
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 0.1, scale: 1 }}
					transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
				/>
				<motion.div
					className="absolute bottom-1/4 right-1/4 w-1/2 sm:w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[100px] sm:blur-[130px] opacity-10 dark:opacity-10"
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 0.1, scale: 1 }}
					transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
				/>
			</div>

			{/* Hero Section */}
			<section className="relative z-10 pt-20 sm:pt-32 pb-12 sm:pb-20">
				<div className="container mx-auto px-4">
					<div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-2">
						<motion.div
							initial="hidden"
							animate={mounted ? "visible" : "hidden"}
							variants={slideInLeft}
							className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left"
						>
							<motion.div
								className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4 sm:mb-6"
								initial={{ opacity: 0, scale: 0.8 }}
								animate={
									mounted
										? { opacity: 1, scale: 1 }
										: { opacity: 0, scale: 0.8 }
								}
								transition={{ delay: 0.3, duration: 0.6 }}
							>
								<Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500" />
								<span className="text-xs sm:text-sm font-medium">
									AI-Powered Floor Plan Design
								</span>
							</motion.div>
							<h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
								Design Your Dream Home with{" "}
								<motion.span
									className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent inline-block"
									initial={{ opacity: 0, rotateX: -90 }}
									animate={
										mounted
											? { opacity: 1, rotateX: 0 }
											: { opacity: 0, rotateX: -90 }
									}
									transition={{ delay: 0.5, duration: 0.8 }}
								>
									AI
								</motion.span>
							</h1>
							<p className="mb-6 sm:mb-8 text-base sm:text-lg text-foreground/70 leading-relaxed">
								Generate custom floor plans instantly based on your
								requirements. Multiple design options, no waiting, perfect
								results.
							</p>
							<motion.div
								className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
								initial={{ opacity: 0, y: 30 }}
								animate={
									mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
								}
								transition={{ delay: 0.7, duration: 0.6 }}
							>
								<Button
									onClick={() => router.push("/generate")}
									size="lg"
									className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
								>
									Create Your Floor Plan
									<ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
								</Button>
								<a
									href="#how-it-works"
									onClick={(e) => {
										e.preventDefault();
										scrollToSection("how-it-works");
									}}
									className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors px-4 py-2 hover:gap-3"
								>
									<span className="text-sm sm:text-base">
										How it works
									</span>
									<ChevronRight className="h-3 sm:h-4 w-3 sm:w-4" />
								</a>
							</motion.div>
						</motion.div>

						<motion.div
							initial="hidden"
							animate={mounted ? "visible" : "hidden"}
							variants={slideInRight}
							className="relative max-w-md mx-auto"
						>
							<motion.div
								className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl"
								whileHover={{ scale: 1.02 }}
								transition={{ duration: 0.3 }}
							>
								<motion.div
									className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-75 blur-sm"
									animate={{
										rotate: [0, 180, 360],
									}}
									transition={{
										duration: 8,
										repeat: Number.POSITIVE_INFINITY,
										ease: "linear",
									}}
								/>
								<div className="relative w-full h-auto">
									<Image
										src="/3d-floor-plan-1000x1000.png"
										alt="Floor plan example"
										width={1000}
										height={1000}
										className="rounded-2xl sm:rounded-3xl bg-background w-full h-auto"
									/>
								</div>
								<motion.div
									className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6 backdrop-blur-sm"
									initial={{ opacity: 0, y: 20 }}
									animate={
										mounted
											? { opacity: 1, y: 0 }
											: { opacity: 0, y: 20 }
									}
									transition={{ delay: 1, duration: 0.6 }}
								>
									<p className="text-base sm:text-lg font-medium text-white">
										Modern 3-bedroom floor plan
									</p>
									<p className="text-xs sm:text-sm text-white/70">
										Generated in seconds with AI
									</p>
								</motion.div>
							</motion.div>

							{/* Decorative elements */}
							<motion.div
								className="absolute -right-2 sm:-right-4 -top-2 sm:-top-4 h-16 sm:h-24 w-16 sm:w-24 rounded-full bg-purple-500/20 blur-xl"
								animate={{
									scale: [1, 1.2, 1],
									opacity: [0.2, 0.4, 0.2],
								}}
								transition={{
									duration: 4,
									repeat: Number.POSITIVE_INFINITY,
									ease: "easeInOut",
								}}
							/>
							<motion.div
								className="absolute -bottom-4 sm:-bottom-8 -left-4 sm:-left-8 h-24 sm:h-40 w-24 sm:w-40 rounded-full bg-cyan-500/20 blur-xl"
								animate={{
									scale: [1, 1.3, 1],
									opacity: [0.2, 0.3, 0.2],
								}}
								transition={{
									duration: 5,
									repeat: Number.POSITIVE_INFINITY,
									ease: "easeInOut",
								}}
							/>

							{/* Floating badges - hidden on mobile, visible on larger screens */}
							<motion.div
								className="hidden lg:block absolute -right-10 top-1/4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl"
								initial={{ opacity: 0, x: 20 }}
								animate={
									mounted ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }
								}
								transition={{ delay: 1.2, duration: 0.6 }}
							>
								<div className="flex items-center gap-2">
									<Clock className="h-4 w-4 text-cyan-400" />
									<span className="text-sm font-medium">
										Instant Generation
									</span>
								</div>
							</motion.div>

							<motion.div
								className="hidden lg:block absolute -left-10 bottom-1/4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl"
								initial={{ opacity: 0, x: -20 }}
								animate={
									mounted
										? { opacity: 1, x: 0 }
										: { opacity: 0, x: -20 }
								}
								transition={{ delay: 1.4, duration: 0.6 }}
							>
								<div className="flex items-center gap-2">
									<Layers className="h-4 w-4 text-purple-400" />
									<span className="text-sm font-medium">
										Multiple Designs
									</span>
								</div>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section id="features" className="relative z-10 py-12 sm:py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="text-center mb-12 sm:mb-16"
					>
						<div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4">
							<Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500" />
							<span className="text-xs sm:text-sm font-medium">
								Key Features
							</span>
						</div>
						<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">
							Why Choose{" "}
							<span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
								FloorPlanAI
							</span>
						</h2>
						<p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto px-4">
							Our AI-powered platform offers unmatched speed, flexibility,
							and design quality for your floor plan needs
						</p>
					</motion.div>

					<motion.div
						className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
					>
						{[
							{
								icon: <Zap className="h-8 sm:h-10 w-8 sm:w-10" />,
								title: "Instant Generation",
								description:
									"Create multiple floor plan designs in seconds, not days or weeks.",
								gradient: "from-purple-500 to-fuchsia-500",
							},
							{
								icon: <Layers className="h-8 sm:h-10 w-8 sm:w-10" />,
								title: "Multiple Designs",
								description:
									"Compare different layout options to find the perfect fit for your needs.",
								gradient: "from-cyan-500 to-blue-500",
							},
							{
								icon: <Sparkles className="h-8 sm:h-10 w-8 sm:w-10" />,
								title: "Customizable",
								description:
									"Specify exactly what you need - from room count to dimensions and style.",
								gradient: "from-emerald-500 to-teal-500",
							},
						].map((feature, index) => (
							<motion.div
								key={index}
								variants={fadeInUp}
								whileHover={{
									scale: 1.05,
									rotateY: 5,
									transition: { duration: 0.3 },
								}}
								className="bg-foreground/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-foreground/10 hover:border-foreground/20 transition-all hover:shadow-xl hover:shadow-purple-500/5 group"
							>
								<motion.div
									className={`mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 sm:p-5 text-white inline-block group-hover:scale-110 transition-transform duration-300`}
									whileHover={{ rotate: [0, -10, 10, -10, 0] }}
									transition={{ duration: 0.5 }}
								>
									{feature.icon}
								</motion.div>
								<h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-semibold">
									{feature.title}
								</h3>
								<p className="text-sm sm:text-base text-foreground/70">
									{feature.description}
								</p>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* How It Works Section */}
			<section id="how-it-works" className="relative z-10 py-12 sm:py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="text-center mb-12 sm:mb-16"
					>
						<div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4">
							<Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500" />
							<span className="text-xs sm:text-sm font-medium">
								Simple Process
							</span>
						</div>
						<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">
							How It Works
						</h2>
						<p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto px-4">
							Our simple three-step process makes creating professional
							floor plans effortless
						</p>
					</motion.div>

					<motion.div
						className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
					>
						{[
							{
								number: "01",
								title: "Input Your Requirements",
								description:
									"Tell us about your dream home - how many bedrooms, bathrooms, and other rooms you need, along with the dimensions and style preferences.",
								gradient: "from-purple-500 to-fuchsia-500",
							},
							{
								number: "02",
								title: "AI Generates Options",
								description:
									"Our advanced AI algorithm creates several floor plan options based on your specifications, optimizing for space efficiency and flow.",
								gradient: "from-cyan-500 to-blue-500",
							},
							{
								number: "03",
								title: "Choose & Download",
								description:
									"Review the different floor plan options, select your favorite, and download it in multiple formats for your project.",
								gradient: "from-emerald-500 to-teal-500",
							},
						].map((step, index) => (
							<motion.div
								key={index}
								variants={fadeInUp}
								whileHover={{
									y: -10,
									transition: { duration: 0.3 },
								}}
								className="bg-foreground/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-foreground/10 hover:border-foreground/20 transition-all relative overflow-hidden group hover:shadow-xl hover:shadow-purple-500/5"
							>
								<motion.div
									className={`absolute right-2 sm:right-4 top-2 sm:top-4 text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-bold opacity-5 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500 pointer-events-none z-0`}
									animate={{
										opacity: [0.05, 0.15, 0.05],
										scale: [1, 1.1, 1],
									}}
									transition={{
										duration: 3,
										repeat: Number.POSITIVE_INFINITY,
										repeatType: "reverse",
									}}
								>
									{step.number}
								</motion.div>
								<div className="relative z-10">
									<motion.div
										className={`mb-4 sm:mb-6 w-12 sm:w-14 h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white font-bold text-base sm:text-lg group-hover:scale-110 transition-transform duration-300`}
										whileHover={{
											rotate: 360,
											transition: { duration: 0.6 },
										}}
									>
										{index + 1}
									</motion.div>
									<h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-semibold text-foreground/90">
										{step.title}
									</h3>
									<p className="text-sm sm:text-base text-foreground/85">
										{step.description}
									</p>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="relative z-10 py-12 sm:py-20">
				<div className="container mx-auto px-2 sm:px-4 lg:px-8">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 xl:p-14 border border-foreground/10 shadow-2xl overflow-hidden relative"
					>
						{/* Background decorative elements */}
						<motion.div
							className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
							animate={{
								scale: [1, 1.2, 1],
								opacity: [0.1, 0.2, 0.1],
							}}
							transition={{
								duration: 8,
								repeat: Number.POSITIVE_INFINITY,
								repeatType: "reverse",
							}}
						></motion.div>
						<motion.div
							className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
							animate={{
								scale: [1, 1.3, 1],
								opacity: [0.1, 0.15, 0.1],
							}}
							transition={{
								duration: 10,
								repeat: Number.POSITIVE_INFINITY,
								repeatType: "reverse",
							}}
						></motion.div>

						<div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
							<div className="text-center lg:text-left relative z-10">
								<div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-4 sm:mb-6">
									<Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-purple-400" />
									<span className="text-xs sm:text-sm font-medium">
										Get Started Today
									</span>
								</div>
								<h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 tracking-tight">
									Ready to Design Your Dream Home?
								</h2>
								<p className="text-foreground/70 mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg">
									Create your custom floor plan in minutes with our
									AI-powered tool. No design experience needed.
								</p>
								<motion.ul
									className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-left max-w-md mx-auto lg:mx-0"
									variants={staggerContainer}
									initial="hidden"
									whileInView="visible"
									viewport={{ once: true }}
								>
									{[
										"Multiple design options for every input",
										"Customizable to your exact specifications",
										"Download and share your designs instantly",
									].map((item, index) => (
										<motion.li
											key={index}
											className="flex items-start"
											variants={fadeInUp}
											whileHover={{ x: 5 }}
											transition={{ duration: 0.2 }}
										>
											<motion.div
												className="mr-2 sm:mr-3 mt-1 h-5 sm:h-6 w-5 sm:w-6 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20"
												whileHover={{
													scale: 1.2,
													rotate: 360,
													transition: { duration: 0.5 },
												}}
											>
												<Check className="h-3 sm:h-3.5 w-3 sm:w-3.5 text-white" />
											</motion.div>
											<span className="text-sm sm:text-base text-foreground/80">
												{item}
											</span>
										</motion.li>
									))}
								</motion.ul>
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									whileInView={{ opacity: 1, scale: 1 }}
									viewport={{ once: true }}
									transition={{ delay: 0.3 }}
								>
									<Button
										onClick={() => router.push("/generate")}
										size="lg"
										className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
									>
										Start Designing Now
										<ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
									</Button>
								</motion.div>
							</div>
							<motion.div
								className="relative max-w-md mx-auto lg:max-w-none w-full mt-6 lg:mt-0"
								initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
								whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.8 }}
							>
								<motion.div
									className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-2xl sm:rounded-3xl blur-md"
									animate={{
										scale: [1, 1.05, 1],
									}}
									transition={{
										duration: 4,
										repeat: Number.POSITIVE_INFINITY,
										ease: "easeInOut",
									}}
								/>
								<motion.div
									className="relative rounded-2xl sm:rounded-3xl w-full h-auto shadow-2xl overflow-hidden"
									whileHover={{ scale: 1.02 }}
									transition={{ duration: 0.3 }}
								>
									<Image
										src="/3d-floor-plan-1000x1000.png"
										alt="Floor plan preview"
										width={1000}
										height={1000}
										className="w-full h-auto"
									/>
								</motion.div>

								{/* Floating badge - hidden on small screens */}
								<motion.div
									className="hidden sm:block absolute -right-3 sm:-right-5 -bottom-3 sm:-bottom-5 bg-white/10 backdrop-blur-md px-3 sm:px-4 py-2 rounded-full border border-white/20 shadow-xl"
									variants={floatingAnimation}
									initial="initial"
									animate="animate"
								>
									<div className="flex items-center gap-2">
										<Clock className="h-3 sm:h-4 w-3 sm:w-4 text-cyan-400" />
										<span className="text-xs sm:text-sm font-medium">
											Ready in seconds
										</span>
									</div>
								</motion.div>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* Footer */}
			<footer className="relative z-10 border-t border-foreground/10 py-6 sm:py-8">
				<div className="container mx-auto px-4">
					<motion.div
						className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<motion.div
							className="flex items-center gap-2 group"
							whileHover={{ scale: 1.05 }}
							transition={{ duration: 0.2 }}
						>
							<Logo
								size="small"
								className="relative z-10"
								text="text-2xl sm:text-3xl"
							/>
						</motion.div>

						<div className="text-xs sm:text-sm text-foreground/50 text-center sm:text-right">
							© {new Date().getFullYear()} FloorPlanAI. All rights reserved.
						</div>
					</motion.div>
				</div>
			</footer>
		</div>
	);
};

export default HomePage;

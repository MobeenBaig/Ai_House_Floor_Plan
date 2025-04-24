"use client";

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { useRef } from "react";
import {
	ArrowRight,
	Check,
	ChevronRight,
	Clock,
	Layers,
	Sparkles,
	Zap,
} from "lucide-react";

const HomePage = () => {
	const navigate = useNavigate();
	const scrollRef = useRef(null);

	// Animation variants - simplified
	const fadeInUp = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const staggerContainer = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	};

	const scaleIn = {
		hidden: { opacity: 0, scale: 0.9 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
		},
	};

	const floatingAnimation = {
		initial: { y: 0 },
		animate: {
			y: [0, 5, 0],
			transition: {
				duration: 3,
				ease: "easeInOut",
				repeat: Number.POSITIVE_INFINITY,
			},
		},
	};

	// Smooth scrolling function
	const scrollToSection = (sectionId) => {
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
			className="min-h-screen px-20 bg-background text-foreground overflow-x-hidden"
			ref={scrollRef}>
			{/* Background elements - static */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>

			{/* Hero Section */}
			<section className="relative z-10 pt-28 pb-20">
				<div className="container mx-auto px-4">
					<div className="grid items-center gap-12 md:grid-cols-2">
						<motion.div
							initial="hidden"
							animate="visible"
							variants={fadeInUp}
							className="max-w-xl">
							<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-6">
								<Sparkles className="h-4 w-4 text-purple-500" />
								<span className="text-sm font-medium">
									AI-Powered Floor Plan Design
								</span>
							</div>
							<h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl tracking-tight">
								Design Your Dream Home with{" "}
								<span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
									AI
								</span>
							</h1>
							<p className="mb-8 text-lg text-foreground/70 leading-relaxed">
								Generate custom floor plans instantly based on your
								requirements. Multiple design options, no waiting, perfect
								results.
							</p>
							<div className="flex flex-wrap gap-4 items-center">
								<Button
									onClick={() => navigate("/create")}
									size="lg"
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300">
									Create Your Floor Plan
									<ArrowRight className="ml-2 h-5 w-5" />
								</Button>
								<a
									href="#how-it-works"
									onClick={(e) => {
										e.preventDefault();
										scrollToSection("how-it-works");
									}}
									className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors px-4 py-2">
									<span>How it works</span>
									<ChevronRight className="h-4 w-4" />
								</a>
							</div>

							{/* Stats */}
							<motion.div
								className="grid grid-cols-3 gap-4 mt-12 max-w-md"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.6, duration: 0.6 }}>
								<div className="text-center">
									<div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
										5,000+
									</div>
									<div className="text-xs text-foreground/60 mt-1">
										Floor Plans
									</div>
								</div>
								<div className="text-center">
									<div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
										98%
									</div>
									<div className="text-xs text-foreground/60 mt-1">
										Satisfaction
									</div>
								</div>
								<div className="text-center">
									<div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
										10s
									</div>
									<div className="text-xs text-foreground/60 mt-1">
										Generation Time
									</div>
								</div>
							</motion.div>
						</motion.div>

						<motion.div
							initial="hidden"
							animate="visible"
							variants={scaleIn}
							className="relative">
							<div className="relative mx-auto max-w-md overflow-hidden rounded-3xl shadow-2xl">
								<div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-75 blur-sm"></div>
								<img
									src="/3d-floor-plan-1000x1000.png"
									alt="Floor plan example"
									className="relative rounded-3xl bg-background"
								/>
								<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 backdrop-blur-sm">
									<p className="text-lg font-medium text-white">
										Modern 3-bedroom floor plan
									</p>
									<p className="text-sm text-white/70">
										Generated in seconds with AI
									</p>
								</div>
							</div>

							{/* Decorative elements */}
							<div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-purple-500/20 blur-xl"></div>
							<div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-cyan-500/20 blur-xl"></div>

							{/* Floating badges - simplified */}
							<motion.div
								className="absolute -right-10 top-1/4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl"
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.8, duration: 0.6 }}>
								<div className="flex items-center gap-2">
									<Clock className="h-4 w-4 text-cyan-400" />
									<span className="text-sm font-medium">
										Instant Generation
									</span>
								</div>
							</motion.div>

							<motion.div
								className="absolute -left-10 bottom-1/4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl"
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 1, duration: 0.6 }}>
								<div className="flex items-center gap-2">
									<Layers className="h-4 w-4 text-purple-400" />
									<span className="text-sm font-medium">Multiple Designs</span>
								</div>
							</motion.div>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section id="features" className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="text-center mb-16">
						<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4">
							<Sparkles className="h-4 w-4 text-purple-500" />
							<span className="text-sm font-medium">Key Features</span>
						</div>
						<h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
							Why Choose{" "}
							<span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
								FloorPlanAI
							</span>
						</h2>
						<p className="text-foreground/70 max-w-2xl mx-auto">
							Our AI-powered platform offers unmatched speed, flexibility, and
							design quality for your floor plan needs
						</p>
					</motion.div>

					<motion.div
						className="grid gap-8 md:grid-cols-3"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}>
						{[
							{
								icon: <Zap className="h-10 w-10" />,
								title: "Instant Generation",
								description:
									"Create multiple floor plan designs in seconds, not days or weeks.",
								gradient: "from-purple-500 to-fuchsia-500",
							},
							{
								icon: <Layers className="h-10 w-10" />,
								title: "Multiple Designs",
								description:
									"Compare different layout options to find the perfect fit for your needs.",
								gradient: "from-cyan-500 to-blue-500",
							},
							{
								icon: <Sparkles className="h-10 w-10" />,
								title: "Customizable",
								description:
									"Specify exactly what you need - from room count to dimensions and style.",
								gradient: "from-emerald-500 to-teal-500",
							},
						].map((feature, index) => (
							<motion.div
								key={index}
								variants={fadeInUp}
								className="bg-foreground/5 backdrop-blur-sm rounded-3xl p-8 border border-foreground/10 hover:border-foreground/20 transition-all hover:shadow-xl hover:shadow-purple-500/5 group">
								<motion.div
									className={`mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} p-5 text-white inline-block group-hover:scale-105 transition-transform duration-300`}>
									{feature.icon}
								</motion.div>
								<h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
								<p className="text-foreground/70">{feature.description}</p>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* How It Works Section */}
			<section id="how-it-works" className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="text-center mb-16">
						<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4">
							<Sparkles className="h-4 w-4 text-purple-500" />
							<span className="text-sm font-medium">Simple Process</span>
						</div>
						<h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
							How It Works
						</h2>
						<p className="text-foreground/70 max-w-2xl mx-auto">
							Our simple three-step process makes creating professional floor
							plans effortless
						</p>
					</motion.div>

					<motion.div
						className="grid gap-8 md:grid-cols-3"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}>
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
								className="bg-foreground/5 backdrop-blur-sm rounded-3xl p-8 border border-foreground/10 hover:border-foreground/20 transition-all relative overflow-hidden group hover:shadow-xl hover:shadow-purple-500/5">
								<motion.div
									className={`absolute -right-4 -top-4 text-9xl font-bold opacity-5 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500`}
									animate={{
										opacity: [0.05, 0.1, 0.05],
										scale: [1, 1.05, 1],
									}}
									transition={{
										duration: 3,
										repeat: Number.POSITIVE_INFINITY,
										repeatType: "reverse",
									}}>
									{step.number}
								</motion.div>
								<div className="relative z-10">
									<motion.div
										className={`mb-6 w-14 h-14 rounded-2xl bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform duration-300`}>
										{index + 1}
									</motion.div>
									<h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
									<p className="text-foreground/70">{step.description}</p>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						variants={fadeInUp}
						className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-md rounded-3xl p-10 md:p-14 border border-foreground/10 shadow-2xl overflow-hidden relative">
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
							}}></motion.div>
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
							}}></motion.div>

						<div className="grid md:grid-cols-2 gap-12 items-center">
							<div>
								<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
									<Sparkles className="h-4 w-4 text-purple-400" />
									<span className="text-sm font-medium">Get Started Today</span>
								</div>
								<h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
									Ready to Design Your Dream Home?
								</h2>
								<p className="text-foreground/70 mb-8 text-lg">
									Create your custom floor plan in minutes with our AI-powered
									tool. No design experience needed.
								</p>
								<motion.ul
									className="space-y-4 mb-8"
									variants={staggerContainer}
									initial="hidden"
									whileInView="visible"
									viewport={{ once: true }}>
									{[
										"Multiple design options for every input",
										"Optimized room layouts and space utilization",
										"Customizable to your exact specifications",
										"Download and share your designs instantly",
									].map((item, index) => (
										<motion.li
											key={index}
											className="flex items-start"
											variants={fadeInUp}>
											<motion.div className="mr-3 mt-1 h-6 w-6 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
												<Check className="h-3.5 w-3.5 text-white" />
											</motion.div>
											<span className="text-foreground/80">{item}</span>
										</motion.li>
									))}
								</motion.ul>
								<Button
									onClick={() => navigate("/create")}
									size="lg"
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300">
									Start Designing Now
									<ArrowRight className="ml-2 h-5 w-5" />
								</Button>
							</div>
							<motion.div className="relative">
								<div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-3xl blur-md"></div>
								<img
									src="/3d-floor-plan-1000x1000.png"
									alt="Floor plan preview"
									className="relative rounded-3xl w-full h-auto shadow-2xl"
								/>

								{/* Floating badge */}
								<motion.div
									className="absolute -right-5 -bottom-5 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl"
									variants={floatingAnimation}
									initial="initial"
									animate="animate">
									<div className="flex items-center gap-2">
										<Clock className="h-4 w-4 text-cyan-400" />
										<span className="text-sm font-medium">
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
			<footer className="relative z-10 border-t border-foreground/10 py-4">
				<div className="container mx-auto px-4">
					<div className="flex flex-col md:flex-row items-center justify-between gap-6">
						<div className="flex items-center gap-3">
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl blur-sm"></div>
								<div className="relative bg-background rounded-xl p-2.5">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="url(#footer-gradient)"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
										className="h-6 w-6">
										<defs>
											<linearGradient
												id="footer-gradient"
												x1="0%"
												y1="0%"
												x2="100%"
												y2="100%">
												<stop offset="0%" stopColor="#8B5CF6" />
												<stop offset="100%" stopColor="#06B6D4" />
											</linearGradient>
										</defs>
										<path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
										<path d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
										<path d="M12 12h.01" />
									</svg>
								</div>
							</div>
							<span className="text-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
								FloorPlanAI
							</span>
						</div>

						<div className="text-foreground/50">
							© {new Date().getFullYear()} FloorPlanAI. All rights reserved.
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default HomePage;

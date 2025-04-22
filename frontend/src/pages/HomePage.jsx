"use client";

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Header } from "../components/Header";
import { ArrowRight, Check } from "lucide-react";

const HomePage = () => {
	const navigate = useNavigate();

	return (
		<div className="min-h-screen bg-background text-foreground overflow-x-hidden">
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>

			{/* Header */}

			{/* Hero Section */}
			<section className="relative z-10 pt-32 pb-20">
				<div className="container mx-auto px-4">
					<div className="grid items-center gap-12 md:grid-cols-2">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}>
							<h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
								Design Your Dream Home with{" "}
								<span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
									AI
								</span>
							</h1>
							<p className="mb-8 text-lg text-foreground/70">
								Generate custom floor plans instantly based on your
								requirements. Multiple design options, no waiting.
							</p>
							<div className="flex flex-wrap gap-4">
								<Button
									onClick={() => navigate("/create")}
									size="lg"
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 py-6 text-lg">
									Create Your Floor Plan
									<ArrowRight className="ml-2 h-5 w-5" />
								</Button>
							</div>
						</motion.div>
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.8, delay: 0.2 }}
							className="relative">
							<div className="relative mx-auto max-w-md overflow-hidden rounded-2xl shadow-2xl">
								<div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-75 blur-sm"></div>
								<img
									src="/open-concept-living.png"
									alt="Floor plan example"
									className="relative rounded-2xl bg-background"
								/>
								<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
									<p className="text-lg font-medium text-white">
										Modern 3-bedroom floor plan
									</p>
									<p className="text-sm text-white/70">
										Generated in seconds with AI
									</p>
								</div>
							</div>
							<div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-purple-500/20 blur-xl"></div>
							<div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-cyan-500/20 blur-xl"></div>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section id="features" className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
						className="text-center mb-16">
						<h2 className="text-3xl md:text-4xl font-bold mb-4">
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

					<div className="grid gap-8 md:grid-cols-3">
						{[
							{
								icon: (
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
										className="h-10 w-10">
										<path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
										<path d="M12 6v6l4 2"></path>
									</svg>
								),
								title: "Instant Generation",
								description:
									"Create multiple floor plan designs in seconds, not days or weeks.",
								gradient: "from-purple-500 to-fuchsia-500",
							},
							{
								icon: (
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
										className="h-10 w-10">
										<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"></path>
										<path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2"></path>
										<path d="M19 11h2m-1 -1v2"></path>
									</svg>
								),
								title: "Multiple Designs",
								description:
									"Compare different layout options to find the perfect fit for your needs.",
								gradient: "from-cyan-500 to-blue-500",
							},
							{
								icon: (
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
										className="h-10 w-10">
										<path d="M9.5 7h5"></path>
										<path d="M5 21V5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2"></path>
									</svg>
								),
								title: "Customizable",
								description:
									"Specify exactly what you need - from room count to dimensions and style.",
								gradient: "from-emerald-500 to-teal-500",
							},
						].map((feature, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="bg-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-foreground/10 hover:border-foreground/20 transition-all">
								<div
									className={`mb-6 rounded-xl bg-gradient-to-r ${feature.gradient} p-4 text-white inline-block`}>
									{feature.icon}
								</div>
								<h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
								<p className="text-foreground/70">{feature.description}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* How It Works Section */}
			<section id="how-it-works" className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
						className="text-center mb-16">
						<h2 className="text-3xl md:text-4xl font-bold mb-4">
							How It Works
						</h2>
						<p className="text-foreground/70 max-w-2xl mx-auto">
							Our simple three-step process makes creating professional floor
							plans effortless
						</p>
					</motion.div>

					<div className="grid gap-8 md:grid-cols-3">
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
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="bg-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-foreground/10 hover:border-foreground/20 transition-all relative overflow-hidden">
								<div
									className={`absolute -right-4 -top-4 text-8xl font-bold opacity-10 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
									{step.number}
								</div>
								<div className="relative z-10">
									<div
										className={`mb-6 w-12 h-12 rounded-full bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white font-bold text-lg`}>
										{index + 1}
									</div>
									<h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
									<p className="text-foreground/70">{step.description}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="relative z-10 py-20">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
						className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-foreground/10">
						<div className="grid md:grid-cols-2 gap-8 items-center">
							<div>
								<h2 className="text-3xl md:text-4xl font-bold mb-4">
									Ready to Design Your Dream Home?
								</h2>
								<p className="text-foreground/70 mb-6">
									Create your custom floor plan in minutes with our AI-powered
									tool. No design experience needed.
								</p>
								<ul className="space-y-3 mb-8">
									{[
										"Multiple design options for every input",
										"Optimized room layouts and space utilization",
										"Customizable to your exact specifications",
										"Download and share your designs instantly",
									].map((item, index) => (
										<li key={index} className="flex items-start">
											<div className="mr-3 mt-1 h-5 w-5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
												<Check className="h-3 w-3 text-white" />
											</div>
											<span className="text-foreground/80">{item}</span>
										</li>
									))}
								</ul>
								<Button
									onClick={() => navigate("/create")}
									size="lg"
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 py-6 text-lg">
									Start Designing Now
									<ArrowRight className="ml-2 h-5 w-5" />
								</Button>
							</div>
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-2xl blur-md"></div>
								<img
									src="/open-concept-living.png"
									alt="Floor plan preview"
									className="relative rounded-2xl w-full h-auto"
								/>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* Footer */}
			<footer className="relative z-10 border-t border-foreground/10 py-12">
				<div className="container mx-auto px-4">
					<div className="flex flex-col md:flex-row items-center justify-between gap-6">
						<div className="flex items-center gap-2">
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg blur-sm"></div>
								<div className="relative bg-background rounded-lg p-2">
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
							<span className="text-lg font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
								FloorPlanAI
							</span>
						</div>
						<div className="flex space-x-6">
							<a
								href="#"
								className="text-foreground/50 hover:text-foreground/80 transition-colors">
								Privacy Policy
							</a>
							<a
								href="#"
								className="text-foreground/50 hover:text-foreground/80 transition-colors">
								Terms of Service
							</a>
							<a
								href="#"
								className="text-foreground/50 hover:text-foreground/80 transition-colors">
								Contact
							</a>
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

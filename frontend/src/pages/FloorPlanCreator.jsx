"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { FloorPlanCanvas } from "../components/FloorPlanCanvas";
import { FloorPlanCard } from "../components/FloorPlanCard";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";

const FloorPlanCreator = () => {
	const navigate = useNavigate();
	const [showResults, setShowResults] = useState(false);
	const [selectedPlan, setSelectedPlan] = useState(0);
	const [isGenerating, setIsGenerating] = useState(false);
	const [sidebarOpen, setSidebarOpen] = useState(true);
	const [isMobile, setIsMobile] = useState(false);
	const [inputs, setInputs] = useState({
		width: 12,
		length: 15,
		bedrooms: 3,
		bathrooms: 2,
		kitchens: 1,
		livingRooms: 1,
		diningRooms: 1,
		mediaRooms: 0,
		offices: 0,
		gymRooms: 0,
		garages: 0,
		laundryRooms: 0,
		libraries: 0,
		gameRooms: 0,
	});

	// Check if mobile on mount and when window resizes
	useEffect(() => {
		const checkIfMobile = () => {
			setIsMobile(window.innerWidth < 1024);
			if (window.innerWidth < 1024) {
				setSidebarOpen(false);
			}
		};

		checkIfMobile();
		window.addEventListener("resize", checkIfMobile);

		return () => {
			window.removeEventListener("resize", checkIfMobile);
		};
	}, []);

	// Generate 3 different floor plan variations
	const floorPlans = [
		{ ...inputs, variant: "standard", id: 1 },
		{ ...inputs, variant: "spacious", id: 2 },
		{ ...inputs, variant: "efficient", id: 3 },
	];

	const handleInputChange = (field, value) => {
		setInputs((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSliderChange = (field, value) => {
		setInputs((prev) => ({
			...prev,
			[field]: value[0],
		}));
	};

	const handleSubmit = (e) => {
		if (e) e.preventDefault();
		setIsGenerating(true);

		// Simulate AI generation time
		setTimeout(() => {
			setIsGenerating(false);
			setShowResults(true);
			if (isMobile) setSidebarOpen(false);
		}, 1500);
	};

	return (
		<div className="min-h-screen bg-background text-foreground overflow-hidden">
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>

			{/* Header */}
			{/* <Header /> */}

			<div className="relative z-10 flex h-screen pt-16">
				{/* Sidebar */}
				<Sidebar
					inputs={inputs}
					handleInputChange={handleInputChange}
					handleSliderChange={handleSliderChange}
					handleSubmit={handleSubmit}
					isGenerating={isGenerating}
					sidebarOpen={sidebarOpen}
					setSidebarOpen={setSidebarOpen}
					isMobile={isMobile}
				/>

				{/* Main Content */}
				<div
					className={`flex-1 transition-all duration-300 overflow-y-auto ${
						sidebarOpen && !isMobile ? "ml-80" : "ml-0"
					}`}>
					<div className="container mx-auto px-4 py-8">
						<motion.header
							initial={{ opacity: 0, y: -20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							className="mb-12 text-center">
							<h1 className="mb-3 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-500 bg-clip-text text-transparent">
								{showResults ? "Your Floor Plans" : "Design Your Space"}
							</h1>
							<p className="mx-auto max-w-2xl text-lg text-foreground/70">
								{showResults
									? "Explore your custom floor plan designs"
									: "Create your perfect floor plan with our AI-powered designer"}
							</p>
						</motion.header>

						{!showResults ? (
							<div className="flex flex-col items-center justify-center min-h-[400px]">
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.5 }}
									className="text-center">
									<div className="relative mx-auto w-64 h-64 mb-8">
										<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full animate-pulse"></div>
										<div
											className="absolute inset-4 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full animate-pulse"
											style={{ animationDelay: "300ms" }}></div>
										<div
											className="absolute inset-8 bg-gradient-to-r from-purple-500/40 to-cyan-500/40 rounded-full animate-pulse"
											style={{ animationDelay: "600ms" }}></div>
										<div className="absolute inset-0 flex items-center justify-center">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 24 24"
												fill="none"
												stroke="url(#icon-gradient)"
												strokeWidth="1.5"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-24 w-24">
												<defs>
													<linearGradient
														id="icon-gradient"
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
									<p className="text-xl text-foreground/80 mb-6">
										{isMobile
											? "Open the sidebar to customize your floor plan"
											: "Customize your floor plan parameters in the sidebar"}
									</p>
									{isMobile && !sidebarOpen && (
										<Button
											onClick={() => setSidebarOpen(true)}
											className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8">
											Open Sidebar
										</Button>
									)}
								</motion.div>
							</div>
						) : (
							<div className="mx-auto max-w-6xl">
								<motion.div
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5 }}>
									{/* Results header */}
									<div className="flex flex-col md:flex-row justify-between items-center mb-8">
										<div>
											<h2 className="text-2xl font-bold mb-2">
												Your Floor Plan Designs
											</h2>
											<p className="text-foreground/60">
												We've generated {floorPlans.length} unique designs based
												on your requirements
											</p>
										</div>
										<div className="flex gap-4 mt-4 md:mt-0">
											<Button
												variant="outline"
												onClick={() => setShowResults(false)}
												className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full">
												Edit Requirements
											</Button>
											<Button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full">
												Save All Designs
											</Button>
										</div>
									</div>

									{/* Floor plan cards */}
									<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
										{floorPlans.map((plan, index) => (
											<FloorPlanCard
												key={plan.id}
												plan={plan}
												isSelected={selectedPlan === index}
												onClick={() => setSelectedPlan(index)}
											/>
										))}
									</div>

									{/* Selected floor plan details */}
									<motion.div
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: 0.2 }}
										className="mt-12 bg-foreground/5 backdrop-blur-lg rounded-3xl p-8 border border-foreground/10 shadow-xl">
										<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
											<div>
												<h3 className="text-2xl font-bold mb-1 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
													{floorPlans[selectedPlan].variant === "standard"
														? "Standard Layout"
														: floorPlans[selectedPlan].variant === "spacious"
														? "Spacious Layout"
														: "Efficient Layout"}
												</h3>
												<p className="text-foreground/60">
													{floorPlans[selectedPlan].variant === "standard"
														? "Balanced room sizes with traditional layout"
														: floorPlans[selectedPlan].variant === "spacious"
														? "Maximized living areas with open concept"
														: "Optimized space usage with compact design"}
												</p>
											</div>
											<div className="flex gap-3 mt-4 md:mt-0">
												<Button
													variant="outline"
													className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full"
													onClick={() => window.print()}>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														className="h-4 w-4 mr-2"
														fill="none"
														viewBox="0 0 24 24"
														stroke="currentColor">
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															strokeWidth={2}
															d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
														/>
													</svg>
													Print
												</Button>
												<Button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full">
													<svg
														xmlns="http://www.w3.org/2000/svg"
														className="h-4 w-4 mr-2"
														fill="none"
														viewBox="0 0 24 24"
														stroke="currentColor">
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															strokeWidth={2}
															d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
														/>
													</svg>
													Download
												</Button>
											</div>
										</div>

										<div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-gradient-to-br from-foreground/5 to-foreground/10 p-1">
											<div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl"></div>
											<div className="relative bg-black/30 dark:bg-black/30 rounded-xl overflow-hidden">
												<FloorPlanCanvas
													inputs={floorPlans[selectedPlan]}
													variant={floorPlans[selectedPlan].variant}
													height={500}
												/>
											</div>
										</div>

										<div className="mt-8 grid gap-8 md:grid-cols-2">
											<div className="bg-foreground/5 rounded-2xl p-6">
												<h4 className="text-lg font-semibold mb-4 text-foreground/90">
													House Specifications
												</h4>
												<ul className="space-y-3">
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Dimensions
														</span>
														<span className="font-medium text-foreground">
															{inputs.width}m × {inputs.length}m
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Total Area
														</span>
														<span className="font-medium text-foreground">
															{(inputs.width * inputs.length).toFixed(1)} m²
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">Style</span>
														<span className="font-medium text-foreground">
															{/* {inputs.style.charAt(0).toUpperCase() + inputs.style.slice(1)} */}
														</span>
													</li>
												</ul>
											</div>

											<div className="bg-foreground/5 rounded-2xl p-6">
												<h4 className="text-lg font-semibold mb-4 text-foreground/90">
													Room Count
												</h4>
												<ul className="space-y-3">
													<li className="flex justify-between">
														<span className="text-foreground/60">Bedrooms</span>
														<span className="font-medium text-foreground">
															{inputs.bedrooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Bathrooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.bathrooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">Kitchens</span>
														<span className="font-medium text-foreground">
															{inputs.kitchens}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Living Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.livingRooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Dining Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.diningRooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Media Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.mediaRooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">Offices</span>
														<span className="font-medium text-foreground">
															{inputs.offices}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Gym Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.gymRooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">Garages</span>
														<span className="font-medium text-foreground">
															{inputs.garages}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Laundry Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.laundryRooms}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Libraries
														</span>
														<span className="font-medium text-foreground">
															{inputs.libraries}
														</span>
													</li>
													<li className="flex justify-between">
														<span className="text-foreground/60">
															Game Rooms
														</span>
														<span className="font-medium text-foreground">
															{inputs.gameRooms}
														</span>
													</li>
												</ul>
											</div>
										</div>
									</motion.div>
								</motion.div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default FloorPlanCreator;

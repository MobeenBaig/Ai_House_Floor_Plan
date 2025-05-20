"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { RoomSelector } from "./RoomSelector";
import {
	ChevronLeft,
	ChevronRight,
	Settings,
	Home,
	Maximize,
	Ruler,
	Layers,
	Plus,
	Minus,
} from "lucide-react";
import { useState } from "react";

export function Sidebar({
	inputs,
	handleInputChange,
	handleSliderChange,
	handleSubmit,
	isGenerating,
	sidebarOpen,
	setSidebarOpen,
	isMobile,
}) {
	const toggleSidebar = () => {
		setSidebarOpen(!sidebarOpen);
	};

	// State for input focus to show different UI states
	const [focusedInput, setFocusedInput] = useState(null);

	// Handle direct number input
	const handleNumberInput = (field, value) => {
		// Convert to number and validate
		const numValue = Number.parseFloat(value);
		if (isNaN(numValue)) return;

		// Apply min/max constraints
		let constrainedValue = numValue;
		if (field === "width" || field === "length") {
			constrainedValue = Math.min(Math.max(numValue, 1), 100);
		}

		handleSliderChange(field, [constrainedValue]);
	};

	// Handle increment/decrement buttons
	const adjustValue = (field, increment) => {
		const currentValue = inputs[field];
		const step = field === "width" || field === "length" ? 0.5 : 1;
		const newValue = increment ? currentValue + step : currentValue - step;

		// Apply min/max constraints
		let constrainedValue = newValue;
		if (field === "width" || field === "length") {
			constrainedValue = Math.min(Math.max(newValue, 1), 100);
		}

		handleSliderChange(field, [constrainedValue]);
	};

	return (
		<div className="relative">
			{/* Sidebar */}
			<AnimatePresence mode="wait">
				{sidebarOpen && (
					<motion.div
						initial={{ x: -320 }}
						animate={{ x: 0 }}
						exit={{ x: -320 }}
						transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
						className="fixed inset-y-0 left-0 top-16 z-30 w-80 bg-background/80 dark:bg-background/70 bg-gradient-to-b from-purple-500/5 to-cyan-500/5 backdrop-blur-xl border-r border-foreground/10 dark:border-foreground/10 overflow-y-auto shadow-xl"
						style={{ height: "calc(100vh - 4rem)" }}>
						{/* <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-cyan-500/5 pointer-events-none"></div> */}

						{/* Sidebar Header */}
						<div className="border-b border-foreground/10 px-6 py-4">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="relative">
										<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl blur-sm opacity-70"></div>
										<div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white relative">
											<Settings className="h-5 w-5" />
										</div>
									</div>
									<h2 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
										Floor Plan Designer
									</h2>
								</div>
								{isMobile && (
									<Button
										variant="ghost"
										size="icon"
										onClick={toggleSidebar}
										className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full transition-all duration-300">
										<ChevronLeft className="h-5 w-5" />
									</Button>
								)}
							</div>
						</div>

						{/* Sidebar Content */}
						<div className="p-6 relative z-10 space-y-8">
							{/* Dimensions Section - Modern Card Style with Number Inputs */}
							<div className="group bg-foreground/5 backdrop-blur-md rounded-2xl p-6 border border-foreground/10 shadow-sm transition-all duration-300 hover:border-foreground/20 hover:shadow-lg hover:shadow-purple-500/5">
								<div className="flex items-center gap-3 mb-6">
									<div className="relative">
										<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl blur-sm opacity-60 group-hover:opacity-80 transition-opacity"></div>
										<div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-purple-500 relative group-hover:scale-105 transition-transform">
											<Maximize className="h-5 w-5" />
										</div>
									</div>
									<h3 className="text-base font-semibold text-foreground/90">
										House Dimensions
									</h3>
								</div>

								<div className="space-y-5">
									{/* Width with modern number input */}
									<div className="relative">
										<Label htmlFor="width" className="text-sm mb-2 block">
											<span className="text-foreground/60 flex items-center gap-1">
												<Ruler className="h-3.5 w-3.5" /> Width
											</span>
										</Label>

										<div className="flex justify-center items-center gap-3">
											{/* <div className="relative flex-1">
												<div className="h-1.5 bg-foreground/10 rounded-full mb-2 overflow-hidden">
													<div
														className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all duration-300 ease-out"
														style={{
															width: `${(inputs.width / 30) * 100}%`,
														}}></div>
												</div>
											</div> */}

											<div className="flex items-center">
												<div className="relative w-full group/input">
													<div
														className={`absolute inset-0 rounded-lg ${
															focusedInput === "width"
																? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-sm"
																: ""
														} transition-all duration-300`}></div>
													<div className="relative flex items-center">
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-l-lg border-r-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() => adjustValue("width", false)}
															disabled={inputs.width <= 1}>
															<Minus className="h-3 w-3" />
														</Button>
														<Input
															type="number"
															value={inputs.width}
															onChange={(e) =>
																handleNumberInput("width", e.target.value)
															}
															onFocus={() => setFocusedInput("width")}
															onBlur={() => setFocusedInput(null)}
															className="h-10 w-20 text-center border-x-0 focus:ring-0 bg-foreground/5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium mx-2"
															min={1}
															max={100}
															step={0.5}
														/>
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-r-lg border-l-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() => adjustValue("width", true)}
															disabled={inputs.width >= 100}>
															<Plus className="h-3 w-3" />
														</Button>
														<span className="ml-1 text-sm text-foreground/60">
															m
														</span>
													</div>
												</div>
											</div>
										</div>
									</div>

									{/* Length with modern number input */}
									<div className="relative">
										<Label htmlFor="length" className="text-sm mb-2 block">
											<span className="text-foreground/60 flex items-center gap-1">
												<Ruler className="h-3.5 w-3.5 rotate-90" /> Length
											</span>
										</Label>

										<div className="flex justify-center items-center gap-3">
											{/* <div className="relative flex-1">
												<div className="h-1.5 bg-foreground/10 rounded-full mb-2 overflow-hidden">
													<div
														className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
														style={{
															width: `${(inputs.length / 30) * 100}%`,
														}}></div>
												</div>
											</div> */}

											<div className="flex items-center">
												<div className="relative w-full group/input">
													<div
														className={`absolute inset-0 rounded-lg ${
															focusedInput === "length"
																? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-sm"
																: ""
														} transition-all duration-300`}></div>
													<div className="relative flex items-center">
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-l-lg border-r-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() => adjustValue("length", false)}
															disabled={inputs.length <= 1}>
															<Minus className="h-3 w-3" />
														</Button>
														<Input
															type="number"
															value={inputs.length}
															onChange={(e) =>
																handleNumberInput("length", e.target.value)
															}
															onFocus={() => setFocusedInput("length")}
															onBlur={() => setFocusedInput(null)}
															className="h-10 w-20 text-center border-x-0 focus:ring-0 bg-foreground/5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium mx-2"
															min={1}
															max={100}
															step={0.5}
														/>
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-r-lg border-l-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() => adjustValue("length", true)}
															disabled={inputs.length >= 100}>
															<Plus className="h-3 w-3" />
														</Button>
														<span className="ml-1 text-sm text-foreground/60">
															m
														</span>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div className="text-foreground/60 text-sm flex items-center justify-between bg-foreground/5 p-4 rounded-xl mt-6 border border-foreground/10 hover:border-foreground/20 transition-all group-hover:shadow-sm">
										<span className="flex items-center gap-2">
											<div className="relative">
												<div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-sm opacity-60"></div>
												<div className="relative bg-foreground/5 p-1.5 rounded-full">
													<Layers className="h-4 w-4 text-cyan-500" />
												</div>
											</div>
											Total Area
										</span>
										<span className="text-foreground font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
											{(inputs.width * inputs.length).toFixed(1)}m²
										</span>
									</div>
								</div>
							</div>

							{/* Simplified Room Configuration Section */}
							<div className="group bg-foreground/5 backdrop-blur-md rounded-2xl p-6 border border-foreground/10 shadow-sm transition-all duration-300 hover:border-foreground/20 hover:shadow-lg hover:shadow-purple-500/5">
								<div className="flex items-center gap-3 mb-6">
									<div className="relative">
										<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl blur-sm opacity-60 group-hover:opacity-80 transition-opacity"></div>
										<div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-purple-500 relative group-hover:scale-105 transition-transform">
											<Home className="h-5 w-5" />
										</div>
									</div>
									<h3 className="text-base font-semibold text-foreground/90">
										Room Configuration
									</h3>
								</div>

								<div className="space-y-4">
									<RoomSelector
										inputs={inputs}
										onChange={handleInputChange}
										className="space-y-4"
										simplified={true} // Pass a prop to indicate we want the simplified version
									/>
								</div>
							</div>

							{/* Generate Button - Modern Style */}
							<div className="pt-4">
								<Button
									onClick={handleSubmit}
									disabled={isGenerating}
									className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl py-6 shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 relative overflow-hidden group">
									<div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
									<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
									{isGenerating ? (
										<div className="flex items-center justify-center gap-2 relative z-10">
											<svg
												className="h-5 w-5 animate-spin"
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24">
												<circle
													className="opacity-25"
													cx="12"
													cy="12"
													r="10"
													stroke="currentColor"
													strokeWidth="4"></circle>
												<path
													className="opacity-75"
													fill="currentColor"
													d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											<span>Generating Floor Plan...</span>
										</div>
									) : (
										<span className="flex items-center justify-center gap-2 relative z-10 group-hover:scale-105 transition-transform duration-300">
											<Layers className="h-5 w-5" />
											Generate Floor Plan
										</span>
									)}
								</Button>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Toggle sidebar button - modernized */}
			<div className="fixed left-0 top-1/2 -translate-y-1/2 z-40">
				<div className="relative">
					<div
						className={`absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-r-xl blur-sm opacity-60 transition-all duration-300 ${
							sidebarOpen ? "translate-x-80" : "translate-x-0"
						}`}></div>
					<Button
						variant="ghost"
						size="icon"
						onClick={toggleSidebar}
						className={`relative h-12 w-8 rounded-r-xl rounded-l-none bg-background/80 dark:bg-background/80 backdrop-blur-xl border border-l-0 border-foreground/10 dark:border-foreground/10 text-foreground/80 hover:text-foreground hover:bg-foreground/10 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/20 ${
							sidebarOpen ? "translate-x-80" : "translate-x-0"
						}`}>
						{sidebarOpen ? (
							<ChevronLeft className="h-4 w-4" />
						) : (
							<ChevronRight className="h-4 w-4" />
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}

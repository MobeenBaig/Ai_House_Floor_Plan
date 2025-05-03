"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { RoomSelector } from "./RoomSelector";
import {
	ChevronLeft,
	ChevronRight,
	Settings,
	Home,
	Maximize,
	Ruler,
	Layers,
} from "lucide-react";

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

	return (
		<div className="relative">
			{/* Sidebar */}
			<AnimatePresence mode="wait">
				{sidebarOpen && (
					<motion.div
						initial={{ x: -320 }}
						animate={{ x: 0 }}
						exit={{ x: -320 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
						className="fixed inset-y-0 left-0 top-16 z-30 w-80 bg-background/80 dark:bg-background/80 backdrop-blur-xl border-r border-foreground/10 dark:border-foreground/10 overflow-y-auto shadow-lg"
						style={{ height: "calc(100vh - 4rem)" }}>
						<div className="p-6">
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-2">
									<div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white">
										<Settings className="h-5 w-5" />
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
										className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full">
										<ChevronLeft className="h-5 w-5" />
									</Button>
								)}
							</div>

							<div className="space-y-8">
								{/* Dimensions Section - Modern Card Style */}
								<div className="bg-foreground/5 backdrop-blur-md rounded-2xl p-5 border border-foreground/10 shadow-sm">
									<div className="flex items-center gap-3 mb-4">
										<div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-purple-500">
											<Maximize className="h-5 w-5" />
										</div>
										<h3 className="text-base font-semibold text-foreground/90">
											House Dimensions
										</h3>
									</div>

									<div className="space-y-5">
										<div className="relative">
											<Label
												htmlFor="width"
												className="text-sm flex justify-between mb-2">
												<span className="text-foreground/60 flex items-center gap-1">
													<Ruler className="h-3.5 w-3.5" /> Width
												</span>
												<span className="font-bold text-cyan-400">
													{inputs.width}m
												</span>
											</Label>
											<div className="h-1.5 bg-foreground/10 rounded-full">
												<div
													className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
													style={{
														width: `${(inputs.width / 30) * 100}%`,
													}}></div>
											</div>
											<Slider
												id="width"
												min={5}
												max={30}
												step={0.5}
												value={[inputs.width]}
												onValueChange={(value) =>
													handleSliderChange("width", value)
												}
												className="py-3"
											/>
											<div className="flex justify-between text-xs text-foreground/40 mt-1">
												<span>5m</span>
												<span>30m</span>
											</div>
										</div>

										<div className="relative">
											<Label
												htmlFor="length"
												className="text-sm flex justify-between mb-2">
												<span className="text-foreground/60 flex items-center gap-1">
													<Ruler className="h-3.5 w-3.5 rotate-90" /> Length
												</span>
												<span className="font-bold text-purple-400">
													{inputs.length}m
												</span>
											</Label>
											<div className="h-1.5 bg-foreground/10 rounded-full">
												<div
													className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
													style={{
														width: `${(inputs.length / 30) * 100}%`,
													}}></div>
											</div>
											<Slider
												id="length"
												min={5}
												max={30}
												step={0.5}
												value={[inputs.length]}
												onValueChange={(value) =>
													handleSliderChange("length", value)
												}
												className="py-3"
											/>
											<div className="flex justify-between text-xs text-foreground/40 mt-1">
												<span>5m</span>
												<span>30m</span>
											</div>
										</div>

										<div className="text-foreground/60 text-sm flex items-center justify-between bg-foreground/5 p-3 rounded-xl">
											<span className="flex items-center gap-1.5">
												<Layers className="h-4 w-4 text-cyan-500" />
												Total Area
											</span>
											<span className="text-foreground font-bold">
												{(inputs.width * inputs.length).toFixed(1)}m²
											</span>
										</div>
									</div>
								</div>

								{/* Expanded Room Configuration Section */}
								<div className="bg-foreground/5 backdrop-blur-md rounded-2xl p-5 border border-foreground/10 shadow-sm">
									<div className="flex items-center gap-3 mb-4">
										<div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-purple-500">
											<Home className="h-5 w-5" />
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
											expanded={true} // Pass a prop to indicate we want the expanded version
										/>
									</div>
								</div>

								{/* Generate Button - Modern Style */}
								<div className="pt-2">
									<Button
										onClick={handleSubmit}
										disabled={isGenerating}
										className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl py-6 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300">
										{isGenerating ? (
											<div className="flex items-center justify-center gap-2">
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
											<span className="flex items-center justify-center gap-2">
												<Layers className="h-5 w-5" />
												Generate Floor Plan
											</span>
										)}
									</Button>
								</div>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Toggle sidebar button - modernized */}
			<div className="fixed left-0 top-1/2 -translate-y-1/2 z-40">
				<Button
					variant="ghost"
					size="icon"
					onClick={toggleSidebar}
					className={`h-12 w-8 rounded-r-xl rounded-l-none bg-background/80 dark:bg-background/80 backdrop-blur-xl border border-l-0 border-foreground/10 dark:border-foreground/10 text-foreground/80 hover:text-foreground hover:bg-foreground/10 transition-all duration-300 shadow-lg ${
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
	);
}

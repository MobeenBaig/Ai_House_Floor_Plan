import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	FloorPlanRenderer,
	FloorPlanRendererRef,
} from "@/components/Generate/FloorPlanRenderer";
import {
	FloorPlanDimensions,
	FloorPlanDimensionsRef,
} from "@/components/Generate/FloorPlanDimensions";
import { exportFloorPlanAsPNG } from "@/utils/floorPlanUtils";
import { Home, Download, ArrowLeft, Maximize, Minimize } from "lucide-react";
import { M_TO_FT } from "@/lib/utils";

interface Inputs {
	width: number;
	length: number;
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
	floorPlanLayout?: any;
}

interface FloorPlan extends Inputs {
	id: number;
	color: string;
}

interface GenerateContentProps {
	historySidebarOpen: boolean;
	isMobile: boolean;
	designSidebarOpen: boolean;
	showResults: boolean;
	floorPlan: FloorPlan;
	setShowResults: (show: boolean) => void;
	inputs: Inputs;
	setDesignSidebarOpen: (open: boolean) => void;
	selectedUnit?: string;
	onSaveAllDesigns?: () => void;
}

export function GeneratedContent({
	historySidebarOpen,
	isMobile,
	designSidebarOpen,
	showResults,
	floorPlan,
	setShowResults,
	inputs,
	setDesignSidebarOpen,
	selectedUnit = "m²",
	onSaveAllDesigns,
}: GenerateContentProps) {
	const floorPlanRendererRef = useRef<FloorPlanRendererRef>(null);
	const [viewMode, setViewMode] = useState<"standard" | "dimensions">("standard");
	const [isFullscreen, setIsFullscreen] = useState(false);

	const handleExportFloorPlan = () => {
		const svgElement = floorPlanRendererRef.current?.getSVGElement();
		if (svgElement) {
			exportFloorPlanAsPNG(svgElement, `floor-plan-${Date.now()}`);
		}
	};

	return (
		<div
			className={`flex-1 overflow-y-auto transition-all duration-300 ${
				historySidebarOpen && !isMobile
					? "lg:ml-72"
					: !isMobile
						? "lg:ml-20"
						: "ml-0"
			} ${
				designSidebarOpen && !isMobile
					? "lg:mr-80"
					: !isMobile
						? "lg:mr-[73px]"
						: "mr-0"
			}`}
		>
			<div className="container mx-auto px-4 py-8">
				<motion.header
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="mb-12 text-center"
				>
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
							className="text-center"
						>
							<div className="relative mx-auto w-64 h-64 mb-8">
								<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full animate-pulse"></div>
								<div
									className="absolute inset-4 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full animate-pulse"
									style={{ animationDelay: "300ms" }}
								></div>
								<div
									className="absolute inset-8 bg-gradient-to-r from-purple-500/40 to-cyan-500/40 rounded-full animate-pulse"
									style={{ animationDelay: "600ms" }}
								></div>
								<div className="absolute inset-0 flex items-center justify-center">
									<Home
										className="h-24 w-auto text-transparent"
										style={{
											stroke: "url(#logo-gradient)",
										}}
									/>
									<svg width="0" height="0" className="absolute">
										<defs>
											<linearGradient
												id="logo-gradient"
												x1="0%"
												y1="0%"
												x2="100%"
												y2="100%"
											>
												<stop offset="0%" stopColor="#8B5CF6" />
												<stop offset="100%" stopColor="#06B6D4" />
											</linearGradient>
										</defs>
									</svg>
								</div>
							</div>
							<p className="text-xl text-foreground/80 mb-6">
								{isMobile
									? "Open the sidebar to customize your floor plan"
									: "Customize your floor plan parameters in the sidebar"}
							</p>
							{isMobile && !designSidebarOpen && (
								<Button
									onClick={() => setDesignSidebarOpen(true)}
									className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8"
								>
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
							transition={{ duration: 0.5 }}
						>
							{/* Results header */}
							<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
								<div>
									<h2 className="text-2xl font-bold mb-2">
										Your Floor Plan Design
									</h2>
									<p className="text-foreground/60 text-sm sm:text-base">
										Your custom floor plan design based on your
										requirements
									</p>
								</div>
								<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
									<Button
										variant="outline"
										onClick={() => {
											setShowResults(false);
											setDesignSidebarOpen(true);
										}}
										className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full flex items-center justify-center gap-2 w-full sm:w-auto"
									>
										<ArrowLeft className="h-4 w-4" />
										Edit Requirements
									</Button>
									<Button
										className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full w-full sm:w-auto"
										onClick={onSaveAllDesigns}
									>
										Save Design
									</Button>
								</div>
							</div>

							{/* Selected floor plan details - modernized */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.2 }}
								className="mt-12 bg-foreground/5 backdrop-blur-lg rounded-3xl p-8 border border-foreground/10 shadow-xl"
							>
								<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
									<div>
										<h3
											className={`text-2xl font-bold mb-1 bg-gradient-to-r ${floorPlan.color} bg-clip-text text-transparent`}
										>
											Floor Plan Design
										</h3>
										{/* <p className="text-foreground/60">
                          Modern design with optimal space utilization
                        </p> */}
									</div>
									<div className="flex gap-3 mt-4 md:mt-0">
										{floorPlan.floorPlanLayout && (
											<>
												<Button
													variant="outline"
													className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full flex items-center gap-2"
													onClick={() =>
														setViewMode(
															viewMode === "standard"
																? "dimensions"
																: "standard"
														)
													}
												>
													{viewMode === "standard"
														? "Show Dimensions"
														: "Standard View"}
												</Button>
												<Button
													variant="outline"
													className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full flex items-center gap-2"
													onClick={() => setIsFullscreen(true)}
												>
													<Maximize className="h-4 w-4" />
													View Fullscreen
												</Button>
												<Button
													className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full flex items-center gap-2"
													onClick={handleExportFloorPlan}
												>
													<Download className="h-4 w-4" />
													Download
												</Button>
											</>
										)}
									</div>
								</div>

								<div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-gradient-to-br from-foreground/5 to-foreground/10 p-1">
									<div
										className={`absolute inset-0 bg-gradient-to-r ${floorPlan.color} opacity-10 rounded-2xl`}
									></div>
									<div className="relative bg-black/30 dark:bg-black/30 rounded-xl overflow-hidden">
										{floorPlan.floorPlanLayout ? (
											viewMode === "standard" ? (
												<FloorPlanRenderer
													ref={floorPlanRendererRef}
													data={floorPlan.floorPlanLayout}
													width={1100}
													height={700}
												/>
											) : (
												<FloorPlanDimensions
													ref={floorPlanRendererRef}
													data={floorPlan.floorPlanLayout}
													width={1100}
													height={700}
												/>
											)
										) : (
											<div className="flex items-center justify-center h-[700px] bg-foreground/5 rounded-xl">
												<div className="text-center p-8">
													<p className="text-xl font-semibold text-foreground/80 mb-2">
														No Floor Plan Available
													</p>
													<p className="text-foreground/60">
														Unable to generate floor plan.
														Please try again.
													</p>
												</div>
											</div>
										)}
									</div>
								</div>

								<div className="mt-8 grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2">
									<div className="bg-foreground/5 rounded-2xl p-4 sm:p-5 md:p-6 border border-foreground/10 hover:border-foreground/20 transition-all">
										<h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground/90">
											House Specifications
										</h4>
										<ul className="space-y-2 sm:space-y-3">
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Dimensions
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{(selectedUnit === "ft²"
														? inputs.width * M_TO_FT
														: inputs.width
													).toFixed(1)}
													{selectedUnit === "ft²" ? "ft" : "m"}{" "}
													×{" "}
													{(selectedUnit === "ft²"
														? inputs.length * M_TO_FT
														: inputs.length
													).toFixed(1)}
													{selectedUnit === "ft²" ? "ft" : "m"}
												</span>
											</li>
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Total Area
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{(selectedUnit === "ft²"
														? inputs.width *
															inputs.length *
															(M_TO_FT * M_TO_FT)
														: inputs.width * inputs.length
													).toFixed(1)}{" "}
													{selectedUnit === "ft²"
														? "ft²"
														: "m²"}
												</span>
											</li>
										</ul>
									</div>

									<div className="bg-foreground/5 rounded-2xl p-4 sm:p-5 md:p-6 border border-foreground/10 hover:border-foreground/20 transition-all">
										<h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground/90">
											Room Count
										</h4>
										<ul className="space-y-2 sm:space-y-3">
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Bedrooms
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{inputs.bedrooms}
												</span>
											</li>
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Bathrooms
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{inputs.bathrooms}
												</span>
											</li>
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Kitchens
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{inputs.kitchens}
												</span>
											</li>
											<li className="flex justify-between items-center">
												<span className="text-foreground/60 text-sm sm:text-base">
													Living Rooms
												</span>
												<span className="font-medium text-foreground text-sm sm:text-base">
													{inputs.livingRooms}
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

			{/* Fullscreen Modal */}
			{isFullscreen && floorPlan.floorPlanLayout && (
				<div className="fixed inset-0 z-[99999] bg-black flex flex-col top-16">
					{/* Modal Header */}
					<div className="flex justify-between items-center p-4 bg-black/80 border-b border-white/10">
						<h3 className="text-white text-xl font-semibold">
							Floor Plan -{" "}
							{viewMode === "standard"
								? "Standard View"
								: "Dimensions View"}
						</h3>
						<div className="flex gap-3">
							<Button
								variant="outline"
								className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-full"
								onClick={() =>
									setViewMode(
										viewMode === "standard"
											? "dimensions"
											: "standard"
									)
								}
							>
								{viewMode === "standard"
									? "Show Dimensions"
									: "Standard View"}
							</Button>
							<Button
								variant="outline"
								className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-full gap-2"
								onClick={() => setIsFullscreen(false)}
							>
								<Minimize className="h-4 w-4" />
								Close
							</Button>
						</div>
					</div>

					{/* Modal Content */}
					<div className="flex-1 overflow-auto flex items-center justify-center p-4">
						{viewMode === "standard" ? (
							<FloorPlanRenderer
								data={floorPlan.floorPlanLayout}
								width={1400}
								height={900}
							/>
						) : (
							<FloorPlanDimensions
								data={floorPlan.floorPlanLayout}
								width={1400}
								height={900}
							/>
						)}
					</div>
				</div>
			)}
		</div>
	);
}

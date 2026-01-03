"use client";

import { motion, AnimatePresence } from "framer-motion";
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RoomSelector } from "@/components/Generate/DesignerSidebar/RoomSelector";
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
import { cn } from "@/lib/utils";
import { MARLA_SIZES } from "@/lib/utils";
import { AREA_RANGE } from "@/lib/utils";
import { M_TO_FT } from "@/lib/utils";
import { useSidebar } from "@/contexts/sidebar-context";

type SidebarProps = any;

export function DesignerSidebar({
	inputs,
	handleInputChange,
	handleSliderChange,
	handleSubmit,
	isGenerating,
	sidebarOpen,
	setSidebarOpen,
	isMobile,
	selectedUnit,
	setSelectedUnit,
}: SidebarProps) {
	const { toggleDesignSidebar } = useSidebar();

	const toggleSidebar = () => {
		toggleDesignSidebar();
	};

	const sidebarVariants = {
		expanded: { width: "320px" }, // w-80
		collapsed: { width: "73px" },
	};

	// For mobile, calculate full width minus some padding
	const mobileWidth =
		typeof window !== "undefined" ? `${window.innerWidth}px` : "100vw";

	const [focusedInput, setFocusedInput] = useState<any>(null);
	const [selectedMarla, setSelectedMarla] = useState<string | null>(null);
	const [widthInput, setWidthInput] = useState<string>("");
	const [lengthInput, setLengthInput] = useState<string>("");
	const SQ_M_TO_SQ_FT = M_TO_FT * M_TO_FT; // Exact conversion: 1 m² = (3.28084)² ft²

	const handleUnitToggle = (unit: string) => {
		if (setSelectedUnit) {
			setSelectedUnit(unit);
		}
	};

	const handleNumberInput = (field: string, value: string) => {
		// Update local input state immediately for responsive typing
		if (field === "width") {
			setWidthInput(value);
		} else if (field === "length") {
			setLengthInput(value);
		}

		const numValue = Number.parseFloat(value);
		// Allow empty or partial input during typing
		if (isNaN(numValue) || value === "" || value === "-" || value === ".") {
			return;
		}

		let valueInMeters = numValue;
		if (selectedUnit === "ft²") {
			valueInMeters = numValue / M_TO_FT;
			console.log(
				`Converting ${numValue} ft to ${valueInMeters} meters for ${field}`
			);
		} else {
			console.log(`Using ${numValue} meters directly for ${field}`);
		}

		let constrainedValue = valueInMeters;
		if (field === "width" || field === "length") {
			const minDim = field === "width" ? 6.1 : 10.29;
			constrainedValue = Math.min(Math.max(valueInMeters, minDim), 100);
			// Check area constraint
			const otherDim = field === "width" ? inputs.length : inputs.width;
			const newArea = constrainedValue * otherDim;
			if (newArea < AREA_RANGE.min || newArea > AREA_RANGE.max) {
				return; // Don't allow change if area out of range
			}
		}

		handleSliderChange(field, [constrainedValue]);
		setSelectedMarla(null); // Deselect marla when manually changing inputs
	};

	const handleMarlaSelect = (marlaKey: string) => {
		const size = MARLA_SIZES[marlaKey as keyof typeof MARLA_SIZES];
		if (size) {
			handleSliderChange("width", [size.width]);
			handleSliderChange("length", [size.length]);
			if (size.rooms) {
				handleInputChange("bedrooms", size.rooms.bedrooms);
				handleInputChange("bathrooms", size.rooms.bathrooms);
				handleInputChange("kitchens", size.rooms.kitchens);
				handleInputChange("livingRooms", size.rooms.livingRooms);
			}
			setSelectedMarla(marlaKey);
		}
	};

	const adjustValue = (field: string, increment: boolean) => {
		const currentValue = inputs[field];
		let step = field === "width" || field === "length" ? 0.5 : 1;
		if (selectedUnit === "ft²") {
			step = step / M_TO_FT; // Convert step to meters
		}
		const newValue = increment ? currentValue + step : currentValue - step;

		let constrainedValue = newValue;
		if (field === "width" || field === "length") {
			const minDim = field === "width" ? 6.1 : 10.29;
			constrainedValue = Math.min(Math.max(newValue, minDim), 100);
			// Check area constraint
			const otherDim = field === "width" ? inputs.length : inputs.width;
			const newArea = constrainedValue * otherDim;
			if (newArea < AREA_RANGE.min || newArea > AREA_RANGE.max) {
				return; // Don't allow change if area out of range
			}
		}

		handleSliderChange(field, [constrainedValue]);
		setSelectedMarla(null); // Deselect marla when manually adjusting inputs
	};

	return (
		<div className="relative">
			{/* Mobile Overlay Backdrop */}
			{isMobile && sidebarOpen && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={toggleSidebar}
					className="fixed inset-0 top-16 bg-black/60 backdrop-blur-sm z-20"
				/>
			)}

			{/* Sidebar - Desktop: Collapse/Expand | Mobile: Slide in/out */}
			<motion.div
				className={cn(
					"h-[calc(100vh-4rem)] fixed top-16 right-0 flex flex-col",
					isMobile
						? "bg-white dark:bg-background border-l border-foreground/10 dark:border-foreground/10 shadow-xl z-30"
						: "bg-white dark:bg-background/70 bg-gradient-to-b from-purple-500/5 to-cyan-500/5 backdrop-blur-xl border-l border-foreground/10 dark:border-foreground/10 shadow-xl z-30 hidden lg:flex"
				)}
				variants={isMobile ? undefined : sidebarVariants}
				initial={isMobile ? { x: "100%" } : false}
				animate={
					isMobile
						? sidebarOpen
							? { x: 0 }
							: { x: "100%" }
						: sidebarOpen
							? "expanded"
							: "collapsed"
				}
				transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
				style={isMobile ? { width: mobileWidth } : undefined}
			>
				{/* Sticky Header */}
				<div className="px-4 py-4 sticky top-0 z-10">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="relative">
								<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl blur-sm opacity-70"></div>
								<div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white relative">
									<Settings className="h-5 w-5" />
								</div>
							</div>
							<AnimatePresence mode="wait">
								{(sidebarOpen || isMobile) && (
									<motion.h2
										initial={{ opacity: 0, width: 0 }}
										animate={{ opacity: 1, width: "auto" }}
										exit={{ opacity: 0, width: 0 }}
										transition={{ duration: 0.3 }}
										className="text-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent whitespace-nowrap overflow-hidden"
									>
										Floor Plan Designer
									</motion.h2>
								)}
							</AnimatePresence>
						</div>
						{isMobile && (
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleSidebar}
								className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-500/20 rounded-full"
							>
								<ChevronRight className="h-5 w-5" />
							</Button>
						)}
					</div>
				</div>

				{/* Divider */}
				<div className="border-b border-foreground/10 mx-4"></div>

				{/* Scrollable Content */}
				<div className="flex-1 overflow-y-auto px-3 py-4 relative z-10">
					{(sidebarOpen || isMobile) && (
						<div className="px-3 space-y-8">
							{/* Dimensions Section */}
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

								{/* Marla Size Toggles */}
								<div className="flex flex-wrap gap-2 mb-4">
									{Object.keys(MARLA_SIZES).map((key) => (
										<button
											key={key}
											type="button"
											className={`h-8 px-2 text-xs rounded-md transition-colors focus:outline-none ${
												selectedMarla === key
													? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
													: "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
											}`}
											onClick={() => handleMarlaSelect(key)}
											aria-pressed={selectedMarla === key}
										>
											{key
												.replace("marla", " Marla")
												.replace("kanal", " Kanal")}
										</button>
									))}
								</div>

								{/* Quick unit toggles inserted below the header */}
								<div className="flex items-center gap-2 mb-4 bg-foreground/5 px-3 py-2 rounded-lg border border-foreground/10">
									<button
										type="button"
										className={`h-8 px-3 text-xs rounded-md transition-colors focus:outline-none ${
											selectedUnit === "m²"
												? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
												: "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
										}`}
										onClick={() => handleUnitToggle("m²")}
										aria-pressed={selectedUnit === "m²"}
									>
										m²
									</button>
									<button
										type="button"
										className={`h-8 px-3 text-xs rounded-md transition-colors focus:outline-none ${
											selectedUnit === "ft²"
												? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
												: "bg-foreground/5 text-foreground/70 hover:bg-foreground/10"
										}`}
										onClick={() => handleUnitToggle("ft²")}
										aria-pressed={selectedUnit === "ft²"}
									>
										ft²
									</button>
								</div>

								<div className="space-y-5">
									<div className="relative">
										<Label
											htmlFor="width"
											className="text-sm mb-2 block"
										>
											<span className="text-foreground/60 flex items-center gap-1">
												<Ruler className="h-3.5 w-3.5" /> Width
											</span>
										</Label>

										<div className="flex justify-center items-center gap-3">
											<div className="flex items-center">
												<div className="relative w-full group/input">
													<div
														className={`absolute inset-0 rounded-lg ${
															focusedInput === "width"
																? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-sm"
																: ""
														} transition-all duration-300`}
													></div>
													<div className="relative flex items-center">
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-l-lg border-r-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() =>
																adjustValue(
																	"width",
																	false
																)
															}
															disabled={
																inputs.width <= 6.1 ||
																(inputs.width - 0.5) *
																	inputs.length <
																	AREA_RANGE.min
															}
														>
															<Minus className="h-3 w-3" />
														</Button>
														<Input
															type="number"
															value={
																focusedInput ===
																	"width" &&
																widthInput !== ""
																	? widthInput
																	: selectedUnit ===
																		  "ft²"
																		? (
																				inputs.width *
																				M_TO_FT
																			).toFixed(2)
																		: inputs.width.toFixed(
																				2
																			)
															}
															onChange={(e: any) =>
																handleNumberInput(
																	"width",
																	e.target.value
																)
															}
															onFocus={() => {
																setFocusedInput("width");
																setWidthInput("");
															}}
															onBlur={() => {
																setFocusedInput(null);
																setWidthInput("");
															}}
															className="h-10 w-20 text-center border-x-0 focus:ring-0 bg-foreground/5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium mx-2"
															min={
																selectedUnit === "ft²"
																	? Math.max(
																			6.1 * M_TO_FT,
																			(AREA_RANGE.min /
																				inputs.length) *
																				M_TO_FT
																		)
																	: Math.max(
																			6.1,
																			AREA_RANGE.min /
																				inputs.length
																		)
															}
															max={
																selectedUnit === "ft²"
																	? Math.min(
																			328,
																			(AREA_RANGE.max /
																				inputs.length) *
																				M_TO_FT
																		)
																	: Math.min(
																			100,
																			AREA_RANGE.max /
																				inputs.length
																		)
															}
															step={0.1}
														/>
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-r-lg border-l-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() =>
																adjustValue("width", true)
															}
															disabled={
																inputs.width >= 100 ||
																(inputs.width + 0.5) *
																	inputs.length >
																	AREA_RANGE.max
															}
														>
															<Plus className="h-3 w-3" />
														</Button>
														<span className="ml-1 text-sm text-foreground/60">
															{selectedUnit === "ft²"
																? "ft"
																: "m"}
														</span>
													</div>
												</div>
											</div>
										</div>
									</div>

									{/* Length Section (similar) */}
									<div className="relative">
										<Label
											htmlFor="length"
											className="text-sm mb-2 block"
										>
											<span className="text-foreground/60 flex items-center gap-1">
												<Ruler className="h-3.5 w-3.5 rotate-90" />{" "}
												Length
											</span>
										</Label>

										<div className="flex justify-center items-center gap-3">
											<div className="flex items-center">
												<div className="relative w-full group/input">
													<div
														className={`absolute inset-0 rounded-lg ${
															focusedInput === "length"
																? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-sm"
																: ""
														} transition-all duration-300`}
													></div>
													<div className="relative flex items-center">
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-l-lg border-r-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() =>
																adjustValue(
																	"length",
																	false
																)
															}
															disabled={
																inputs.length <= 10.29 ||
																inputs.width *
																	(inputs.length -
																		0.5) <
																	AREA_RANGE.min
															}
														>
															<Minus className="h-3 w-3" />
														</Button>
														<Input
															type="number"
															value={
																focusedInput ===
																	"length" &&
																lengthInput !== ""
																	? lengthInput
																	: selectedUnit ===
																		  "ft²"
																		? (
																				inputs.length *
																				M_TO_FT
																			).toFixed(2)
																		: inputs.length.toFixed(
																				2
																			)
															}
															onChange={(e: any) =>
																handleNumberInput(
																	"length",
																	e.target.value
																)
															}
															onFocus={() => {
																setFocusedInput("length");
																setLengthInput("");
															}}
															onBlur={() => {
																setFocusedInput(null);
																setLengthInput("");
															}}
															className="h-10 w-20 text-center border-x-0 focus:ring-0 bg-foreground/5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium mx-2"
															min={
																selectedUnit === "ft²"
																	? Math.max(
																			10.29 *
																				M_TO_FT,
																			(AREA_RANGE.min /
																				inputs.width) *
																				M_TO_FT
																		)
																	: Math.max(
																			10.29,
																			AREA_RANGE.min /
																				inputs.width
																		)
															}
															max={
																selectedUnit === "ft²"
																	? Math.min(
																			328,
																			(AREA_RANGE.max /
																				inputs.width) *
																				M_TO_FT
																		)
																	: Math.min(
																			100,
																			AREA_RANGE.max /
																				inputs.width
																		)
															}
															step={0.1}
														/>
														<Button
															variant="outline"
															size="icon"
															className="h-10 w-10 rounded-r-lg border-l-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
															onClick={() =>
																adjustValue(
																	"length",
																	true
																)
															}
															disabled={
																inputs.length >= 100 ||
																inputs.width *
																	(inputs.length +
																		0.5) >
																	AREA_RANGE.max
															}
														>
															<Plus className="h-3 w-3" />
														</Button>
														<span className="ml-1 text-sm text-foreground/60">
															{selectedUnit === "ft²"
																? "ft"
																: "m"}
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
										<span className=" font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
											{(() => {
												let area;
												if (selectedMarla) {
													const size =
														MARLA_SIZES[
															selectedMarla as keyof typeof MARLA_SIZES
														];
													area = size.width * size.length;
												} else {
													area = inputs.width * inputs.length;
												}
												let displayArea = area;
												if (selectedUnit === "ft²") {
													displayArea = area * SQ_M_TO_SQ_FT;
												}
												return `${displayArea.toFixed(2)} ${selectedUnit}`;
											})()}
										</span>
									</div>
								</div>
							</div>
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
										simplified={true}
									/>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Divider */}
				<div className="border-b border-foreground/10 mx-4"></div>

				{/* Sticky Generate Button - Only show when expanded or mobile */}
				{(sidebarOpen || isMobile) && (
					<div className="px-6 py-4 sticky bottom-0 z-10">
						<Button
							onClick={handleSubmit}
							disabled={isGenerating}
							className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl py-6 shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 relative overflow-hidden group"
						>
							<div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
							<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
							{isGenerating ? (
								<div className="flex items-center justify-center gap-2 relative z-10">
									<svg
										className="h-5 w-5 animate-spin"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<circle
											className="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											strokeWidth="4"
										></circle>
										<path
											className="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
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
				)}

				{/* Toggle button - Desktop only, fixed at top */}
				{!isMobile && (
					<div className="absolute -left-3 top-14 z-50">
						<Button
							variant="outline"
							size="icon"
							onClick={toggleSidebar}
							className="h-6 w-6 rounded-full border border-border bg-background shadow-md hover:shadow-lg transition-all relative z-50"
						>
							{sidebarOpen ? (
								<ChevronRight size={12} />
							) : (
								<ChevronLeft size={12} />
							)}
						</Button>
					</div>
				)}
			</motion.div>
		</div>
	);
}

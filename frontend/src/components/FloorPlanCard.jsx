"use client";

import { motion } from "framer-motion";
import { FloorPlanCanvas } from "./FloorPlanCanvas";

export function FloorPlanCard({ plan, isSelected, onClick }) {
	const variantInfo = {
		standard: {
			title: "Standard Layout",
			description: "Balanced room sizes with traditional layout",
			gradient: "from-purple-500 to-cyan-500",
		},
		spacious: {
			title: "Spacious Layout",
			description: "Maximized living areas with open concept",
			gradient: "from-emerald-500 to-teal-500",
		},
		efficient: {
			title: "Efficient Layout",
			description: "Optimized space usage with compact design",
			gradient: "from-amber-500 to-orange-500",
		},
	};

	const info = variantInfo[plan.variant];

	return (
		<motion.div
			className={`relative overflow-hidden rounded-2xl bg-foreground/5 backdrop-blur-sm border transition-all ${
				isSelected
					? "border-foreground ring-1 ring-foreground/50"
					: "border-foreground/10"
			}`}
			whileHover={{ scale: 1.02 }}
			onClick={onClick}>
			<div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/5 z-0"></div>
			{isSelected && (
				<div
					className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-10 z-0`}></div>
			)}
			<div className="relative z-10 p-4">
				<div className="overflow-hidden rounded-xl border border-foreground/10 bg-black/30 mb-4">
					<FloorPlanCanvas inputs={plan} variant={plan.variant} height={200} />
				</div>
				<div className="space-y-2">
					<div className="flex items-center justify-between">
						<h3
							className={`text-lg font-bold bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent`}>
							{info.title}
						</h3>
						{isSelected && (
							<div
								className={`bg-gradient-to-r ${info.gradient} rounded-full p-1`}>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="h-4 w-4 text-white"
									viewBox="0 0 20 20"
									fill="currentColor">
									<path
										fillRule="evenodd"
										d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
										clipRule="evenodd"
									/>
								</svg>
							</div>
						)}
					</div>
					<p className="text-sm text-foreground/60">{info.description}</p>
					<div className="pt-2 flex justify-between text-xs text-foreground/40">
						<span>
							{plan.width}m × {plan.length}m
						</span>
						<span>
							{(plan.width * plan.length * plan.floors).toFixed(1)} m²
						</span>
					</div>
				</div>
			</div>
		</motion.div>
	);
}

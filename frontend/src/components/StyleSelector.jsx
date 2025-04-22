"use client";

import { motion } from "framer-motion";

export function StyleSelector({ value, onChange, className }) {
	const styles = [
		{
			id: "modern",
			name: "Modern",
			description: "Clean lines, minimalist aesthetic, open spaces",
			image: "/placeholder.svg?height=100&width=150",
			gradient: "from-purple-500 to-cyan-500",
		},
		{
			id: "traditional",
			name: "Traditional",
			description: "Classic design with formal spaces and detailed elements",
			image: "/placeholder.svg?height=100&width=150",
			gradient: "from-amber-500 to-red-500",
		},
		{
			id: "open",
			name: "Open Concept",
			description: "Flowing spaces with minimal walls between living areas",
			image: "/placeholder.svg?height=100&width=150",
			gradient: "from-emerald-500 to-teal-500",
		},
		{
			id: "minimalist",
			name: "Minimalist",
			description: "Extreme simplicity with essential elements only",
			image: "/placeholder.svg?height=100&width=150",
			gradient: "from-slate-500 to-zinc-500",
		},
	];

	return (
		<div className={className || "grid grid-cols-1 gap-3"}>
			{styles.map((style) => (
				<motion.div
					key={style.id}
					className={`relative cursor-pointer overflow-hidden rounded-xl border ${
						value === style.id ? "border-foreground" : "border-foreground/10"
					} transition-all hover:border-foreground/50`}
					whileHover={{ scale: 1.02 }}
					onClick={() => onChange(style.id)}>
					<div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/40 z-10"></div>
					<div
						className={`absolute inset-0 bg-gradient-to-br ${
							style.gradient
						} opacity-20 ${value === style.id ? "opacity-40" : ""}`}></div>
					<img
						src={style.image || "/placeholder.svg"}
						alt={style.name}
						className="w-full h-24 object-cover"
					/>
					<div className="absolute bottom-0 left-0 right-0 p-3 z-20">
						<h3 className="text-sm font-bold mb-0.5">{style.name}</h3>
						<p className="text-xs text-foreground/70 line-clamp-2">
							{style.description}
						</p>
					</div>
					{value === style.id && (
						<div className="absolute top-2 right-2 z-20 bg-white text-black rounded-full p-0.5">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-3 w-3"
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
				</motion.div>
			))}
		</div>
	);
}

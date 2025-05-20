"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
	Bed,
	Bath,
	ChefHat,
	Sofa,
	UtensilsCrossed,
	Car,
	Plus,
	Minus,
} from "lucide-react";
import { useState } from "react";

export function RoomSelector({
	inputs,
	onChange,
	className,
	simplified = false,
}) {
	// State for input focus to show different UI states
	const [focusedInput, setFocusedInput] = useState(null);
	const [hoveredRoom, setHoveredRoom] = useState(null);

	// Essential rooms that should always be included
	const essentialRooms = [
		{
			name: "bedrooms",
			label: "Bedrooms",
			icon: <Bed className="h-5 w-5" />,
			min: 0,
			max: 10,
			color: "from-purple-500 to-fuchsia-500",
		},
		{
			name: "bathrooms",
			label: "Bathrooms",
			icon: <Bath className="h-5 w-5" />,
			min: 0,
			max: 5,
			color: "from-cyan-500 to-blue-500",
		},
		{
			name: "kitchens",
			label: "Kitchens",
			icon: <ChefHat className="h-5 w-5" />,
			min: 0,
			max: 2,
			color: "from-amber-500 to-orange-500",
		},
		{
			name: "livingRooms",
			label: "Living Rooms",
			icon: <Sofa className="h-5 w-5" />,
			min: 0,
			max: 3,
			color: "from-emerald-500 to-teal-500",
		},
		{
			name: "diningRooms",
			label: "Dining Rooms",
			icon: <UtensilsCrossed className="h-5 w-5" />,
			min: 0,
			max: 2,
			color: "from-rose-500 to-pink-500",
		},
		{
			name: "garages",
			label: "Garages",
			icon: <Car className="h-5 w-5" />,
			min: 0,
			max: 3,
			color: "from-slate-500 to-gray-500",
		},
	];

	// Handle direct number input
	const handleNumberInput = (field, value) => {
		// Convert to number and validate
		const numValue = Number.parseInt(value);
		if (isNaN(numValue)) return;

		// Find the room to get min/max constraints
		const room = essentialRooms.find((r) => r.name === field);
		if (!room) return;

		// Apply min/max constraints
		const constrainedValue = Math.min(Math.max(numValue, room.min), room.max);
		onChange(field, constrainedValue);
	};

	return (
		<div className={className}>
			{essentialRooms.map((room) => (
				<div
					key={room.name}
					className="bg-foreground/5 backdrop-blur-sm rounded-xl p-4 border border-foreground/10 hover:border-foreground/20 transition-all hover:shadow-sm group"
					onMouseEnter={() => setHoveredRoom(room.name)}
					onMouseLeave={() => setHoveredRoom(null)}>
					<div className="flex items-center gap-2 mb-3">
						<div className="relative">
							<div
								className={`absolute -inset-0.5 bg-gradient-to-r ${room.color} rounded-lg blur-sm opacity-30 group-hover:opacity-60 transition-opacity duration-300`}></div>
							<div
								className={`bg-gradient-to-r ${room.color} p-1.5 rounded-lg text-white relative group-hover:scale-105 transition-transform duration-300`}>
								{room.icon}
							</div>
						</div>
						<span className="text-sm font-medium">{room.label}</span>
					</div>

					<div className="flex flex-col space-y-3">
						<div className="relative w-full flex justify-center">
							<div
								className={`absolute inset-0 rounded-lg ${
									focusedInput === room.name
										? `bg-gradient-to-r ${room.color} blur-sm opacity-20`
										: ""
								} transition-all duration-300`}></div>
							<div className="relative flex items-center">
								<Button
									variant="outline"
									size="icon"
									className="h-10 w-10 rounded-l-lg border-r-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
									onClick={() =>
										onChange(
											room.name,
											Math.max(room.min, (inputs[room.name] || 0) - 1)
										)
									}
									disabled={(inputs[room.name] || 0) <= room.min}>
									<Minus className="h-3 w-3" />
								</Button>
								<Input
									type="number"
									value={inputs[room.name] || 0}
									onChange={(e) => handleNumberInput(room.name, e.target.value)}
									onFocus={() => setFocusedInput(room.name)}
									onBlur={() => setFocusedInput(null)}
									className="h-10 w-24 text-center border-x-0 focus:ring-0 bg-foreground/5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium mx-2"
									min={room.min}
									max={room.max}
									step={1}
								/>
								<Button
									variant="outline"
									size="icon"
									className="h-10 w-10 rounded-r-lg border-l-0 bg-foreground/5 hover:bg-foreground/10 transition-colors"
									onClick={() =>
										onChange(
											room.name,
											Math.min(room.max, (inputs[room.name] || 0) + 1)
										)
									}
									disabled={(inputs[room.name] || 0) >= room.max}>
									<Plus className="h-3 w-3" />
								</Button>
							</div>
						</div>

						{/* <div className="flex items-center justify-between gap-3">
							<div className="relative flex-1 h-1.5 bg-foreground/10 rounded-full overflow-hidden">
								<motion.div
									className={`absolute h-full bg-gradient-to-r ${room.color}`}
									initial={{
										width: `${((inputs[room.name] || 0) / room.max) * 100}%`,
									}}
									animate={{
										width: `${((inputs[room.name] || 0) / room.max) * 100}%`,
									}}
									transition={{ duration: 0.3, ease: "easeOut" }}></motion.div>
							</div>
							<span className="text-xs text-foreground/60 min-w-[24px] text-right">
								{inputs[room.name] || 0}/{room.max}
							</span>
						</div> */}
					</div>
				</div>
			))}
		</div>
	);
}

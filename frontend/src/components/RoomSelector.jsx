"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import {
	Bed,
	Bath,
	ChefHat,
	Sofa,
	UtensilsCrossed,
	Tv,
	Briefcase,
	Dumbbell,
	Car,
	Shirt,
	BookOpen,
	Gamepad2,
} from "lucide-react";

export function RoomSelector({
	inputs,
	onChange,
	className,
	expanded = false,
}) {
	// Basic rooms that were in the original component
	const basicRooms = [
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
	];

	// Additional rooms for the expanded version
	const additionalRooms = [
		{
			name: "mediaRooms",
			label: "Media Rooms",
			icon: <Tv className="h-5 w-5" />,
			min: 0,
			max: 2,
			color: "from-indigo-500 to-violet-500",
		},
		{
			name: "offices",
			label: "Home Offices",
			icon: <Briefcase className="h-5 w-5" />,
			min: 0,
			max: 3,
			color: "from-blue-500 to-indigo-500",
		},
		{
			name: "gymRooms",
			label: "Gym Rooms",
			icon: <Dumbbell className="h-5 w-5" />,
			min: 0,
			max: 1,
			color: "from-red-500 to-orange-500",
		},
		{
			name: "garages",
			label: "Garages",
			icon: <Car className="h-5 w-5" />,
			min: 0,
			max: 3,
			color: "from-slate-500 to-gray-500",
		},
		{
			name: "laundryRooms",
			label: "Laundry Rooms",
			icon: <Shirt className="h-5 w-5" />,
			min: 0,
			max: 1,
			color: "from-sky-500 to-cyan-500",
		},
		{
			name: "libraries",
			label: "Libraries",
			icon: <BookOpen className="h-5 w-5" />,
			min: 0,
			max: 1,
			color: "from-amber-500 to-yellow-500",
		},
		{
			name: "gameRooms",
			label: "Game Rooms",
			icon: <Gamepad2 className="h-5 w-5" />,
			min: 0,
			max: 1,
			color: "from-green-500 to-emerald-500",
		},
	];

	// Combine rooms based on whether we want the expanded version
	const rooms = expanded ? [...basicRooms, ...additionalRooms] : basicRooms;

	return (
		<div className={className}>
			{rooms.map((room) => (
				<div
					key={room.name}
					className="bg-foreground/5 backdrop-blur-sm rounded-xl p-4 border border-foreground/10 hover:border-foreground/20 transition-all hover:shadow-sm">
					<div className="flex items-center justify-between mb-3">
						<div className="flex items-center gap-2">
							<div
								className={`bg-gradient-to-r ${room.color} p-1.5 rounded-lg text-white`}>
								{room.icon}
							</div>
							<span className="text-sm font-medium">{room.label}</span>
						</div>
						<div className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
							{inputs[room.name] || 0}
						</div>
					</div>

					<div className="flex items-center justify-between gap-3">
						<Button
							type="button"
							variant="outline"
							size="icon"
							className="h-7 w-7 rounded-full border-foreground/20 bg-foreground/5 hover:bg-foreground/10 text-foreground"
							onClick={() =>
								onChange(
									room.name,
									Math.max(room.min, (inputs[room.name] || 0) - 1)
								)
							}
							disabled={(inputs[room.name] || 0) <= room.min}>
							-
						</Button>
						<div className="relative flex-1 h-1.5 bg-foreground/10 rounded-full overflow-hidden">
							<motion.div
								className={`absolute h-full bg-gradient-to-r ${room.color}`}
								initial={{
									width: `${((inputs[room.name] || 0) / room.max) * 100}%`,
								}}
								animate={{
									width: `${((inputs[room.name] || 0) / room.max) * 100}%`,
								}}
								transition={{ duration: 0.3 }}></motion.div>
						</div>
						<Button
							type="button"
							variant="outline"
							size="icon"
							className="h-7 w-7 rounded-full border-foreground/20 bg-foreground/5 hover:bg-foreground/10 text-foreground"
							onClick={() =>
								onChange(
									room.name,
									Math.min(room.max, (inputs[room.name] || 0) + 1)
								)
							}
							disabled={(inputs[room.name] || 0) >= room.max}>
							+
						</Button>
					</div>
				</div>
			))}
		</div>
	);
}

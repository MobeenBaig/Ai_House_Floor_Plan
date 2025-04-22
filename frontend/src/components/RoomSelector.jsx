"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";

export function RoomSelector({ inputs, onChange, className }) {
	const rooms = [
		{
			name: "bedrooms",
			label: "Bedrooms",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-5 w-5">
					<path d="M2 9V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" />
					<path d="M2 11v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z" />
					<path d="M4 21v-2" />
					<path d="M20 21v-2" />
				</svg>
			),
			min: 0,
			max: 10,
			color: "from-purple-500 to-fuchsia-500",
		},
		{
			name: "bathrooms",
			label: "Bathrooms",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-5 w-5">
					<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
					<line x1="10" y1="5" x2="8" y2="7" />
					<line x1="2" y1="12" x2="22" y2="12" />
					<line x1="7" y1="19" x2="7" y2="21" />
					<line x1="17" y1="19" x2="17" y2="21" />
				</svg>
			),
			min: 0,
			max: 5,
			color: "from-cyan-500 to-blue-500",
		},
		{
			name: "kitchens",
			label: "Kitchens",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-5 w-5">
					<path d="M19 3v12h2l-3 3-3-3h2V3h-8v12h2l-3 3-3-3h2V3z" />
					<path d="M5 15v.1" />
					<path d="M19 15v.1" />
					<path d="M12 9v.1" />
				</svg>
			),
			min: 0,
			max: 2,
			color: "from-amber-500 to-orange-500",
		},
		{
			name: "livingRooms",
			label: "Living Rooms",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-5 w-5">
					<path d="M3 7V5a2 2 0 0 1 2-2h2" />
					<path d="M17 3h2a2 2 0 0 1 2 2v2" />
					<path d="M21 17v2a2 2 0 0 1-2 2h-2" />
					<path d="M7 21H5a2 2 0 0 1-2-2v-2" />
					<rect x="7" y="7" width="10" height="10" rx="1" />
				</svg>
			),
			min: 0,
			max: 3,
			color: "from-emerald-500 to-teal-500",
		},
		{
			name: "diningRooms",
			label: "Dining Rooms",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-5 w-5">
					<path d="M3 10h18" />
					<path d="M3 14h18" />
					<path d="M5 18h14" />
					<path d="M5 6h14" />
				</svg>
			),
			min: 0,
			max: 2,
			color: "from-rose-500 to-pink-500",
		},
	];

	return (
		<div className={className}>
			{rooms.map((room) => (
				<div
					key={room.name}
					className="bg-foreground/5 backdrop-blur-sm rounded-xl p-4 border border-foreground/10 hover:border-foreground/20 transition-all">
					<div className="flex items-center justify-between mb-3">
						<div className="flex items-center gap-2">
							<div
								className={`bg-gradient-to-r ${room.color} p-1.5 rounded-lg text-white`}>
								{room.icon}
							</div>
							<span className="text-sm font-medium">{room.label}</span>
						</div>
						<div className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
							{inputs[room.name]}
						</div>
					</div>

					<div className="flex items-center justify-between gap-3">
						<Button
							type="button"
							variant="outline"
							size="icon"
							className="h-7 w-7 rounded-full border-foreground/20 bg-foreground/5 hover:bg-foreground/10 text-foreground"
							onClick={() =>
								onChange(room.name, Math.max(room.min, inputs[room.name] - 1))
							}
							disabled={inputs[room.name] <= room.min}>
							-
						</Button>
						<div className="relative flex-1 h-1.5 bg-foreground/10 rounded-full overflow-hidden">
							<motion.div
								className={`absolute h-full bg-gradient-to-r ${room.color}`}
								initial={{ width: `${(inputs[room.name] / room.max) * 100}%` }}
								animate={{ width: `${(inputs[room.name] / room.max) * 100}%` }}
								transition={{ duration: 0.3 }}></motion.div>
						</div>
						<Button
							type="button"
							variant="outline"
							size="icon"
							className="h-7 w-7 rounded-full border-foreground/20 bg-foreground/5 hover:bg-foreground/10 text-foreground"
							onClick={() =>
								onChange(room.name, Math.min(room.max, inputs[room.name] + 1))
							}
							disabled={inputs[room.name] >= room.max}>
							+
						</Button>
					</div>
				</div>
			))}
		</div>
	);
}

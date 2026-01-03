"use client";

import React from "react";
import Image from "next/image";

interface FloorPlanInputs {
	width: number;
	length: number;
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
	floors?: number;
	floorPlanImageUrl?: string | null;
	floorPlanImageCloudinaryUrl?: string | null;
}

export function FloorPlanCanvas({
	inputs,
	variant = "standard",
	height = 600,
}: {
	inputs: FloorPlanInputs;
	variant?: string;
	height?: number;
}) {
	// If we have a generated floor plan image, display it
	if (inputs.floorPlanImageUrl || inputs.floorPlanImageCloudinaryUrl) {
		const imageUrl = inputs.floorPlanImageCloudinaryUrl || inputs.floorPlanImageUrl;
		return (
			<div className="relative w-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
				<div className="p-4">
					<h3 className="text-lg font-semibold mb-2">Generated Floor Plan</h3>
					{/* Removed dimensions and room count display */}
				</div>
				<div className="relative w-full" style={{ minHeight: `${height}px` }}>
					<Image
						src={imageUrl!}
						alt="Generated Floor Plan"
						width={800}
						height={height}
						className="w-full h-auto"
						priority
					/>
				</div>
			</div>
		);
	}

	// Fallback: show placeholder
	return (
		<div
			className="relative w-full bg-white rounded-lg shadow-sm border border-gray-200 flex items-center justify-center"
			style={{ height: `${height}px` }}
		>
			<div className="text-center text-gray-400">
				<svg
					className="mx-auto h-12 w-12 mb-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
					/>
				</svg>
				<p className="text-lg font-medium">No Floor Plan Generated Yet</p>
				<p className="text-sm mt-2">
					Generate a floor plan to see the visualization
				</p>
			</div>
		</div>
	);
}

export default FloorPlanCanvas;

"use client";

import { useState, useRef } from "react";
import {
	FloorPlanRenderer,
	FloorPlanRendererRef,
} from "@/components/Generate/FloorPlanRenderer";
import {
	FloorPlanDimensions,
	FloorPlanDimensionsRef,
} from "@/components/Generate/FloorPlanDimensions";
import { sampleFloorPlanData2 } from "@/utils/sampleFloorPlanData";
import { exportFloorPlanAsPNG, exportFloorPlanAsSVG } from "@/utils/floorPlanUtils";
import { Button } from "@/components/ui/button";

export default function FloorPlanTestPage() {
	const [selectedRenderer, setSelectedRenderer] = useState<"standard" | "dimensions">(
		"standard"
	);
	const floorPlanRef = useRef<FloorPlanRendererRef>(null);
	const dimensionsRef = useRef<FloorPlanDimensionsRef>(null);

	const currentData = sampleFloorPlanData2;

	const handleExportPNG = () => {
		const svgElement =
			selectedRenderer === "standard"
				? floorPlanRef.current?.getSVGElement()
				: dimensionsRef.current?.getSVGElement();
		if (svgElement) {
			exportFloorPlanAsPNG(svgElement, `floor-plan-${selectedRenderer}-sample-2`);
		}
	};

	const handleExportSVG = () => {
		const svgElement =
			selectedRenderer === "standard"
				? floorPlanRef.current?.getSVGElement()
				: dimensionsRef.current?.getSVGElement();
		if (svgElement) {
			exportFloorPlanAsSVG(svgElement, `floor-plan-${selectedRenderer}-sample-2`);
		}
	};

	return (
		<div className="min-h-screen bg-background p-8">
			<div className="max-w-7xl mx-auto">
				<h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
					Floor Plan Renderer Test
				</h1>

				<div className="flex gap-4 mb-8 justify-center flex-wrap">
					<Button
						onClick={() => setSelectedRenderer("standard")}
						className={
							selectedRenderer === "standard"
								? "bg-purple-500"
								: "bg-gray-500"
						}
					>
						Standard View
					</Button>
					<Button
						onClick={() => setSelectedRenderer("dimensions")}
						className={
							selectedRenderer === "dimensions"
								? "bg-purple-500"
								: "bg-gray-500"
						}
					>
						With Dimensions
					</Button>
					<Button
						onClick={handleExportPNG}
						variant="outline"
						className="border-purple-500 text-purple-500 hover:bg-purple-50"
					>
						📥 Export PNG
					</Button>
					<Button
						onClick={handleExportSVG}
						variant="outline"
						className="border-cyan-500 text-cyan-500 hover:bg-cyan-50"
					>
						📥 Export SVG
					</Button>
				</div>

				<div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-8">
					<div className="mb-6">
						<h2 className="text-2xl font-semibold mb-2">
							Sample Floor Plan 2 -{" "}
							{selectedRenderer === "standard"
								? "Standard View"
								: "With Dimensions"}
						</h2>
						<p className="text-gray-600 dark:text-gray-400">
							Total Rooms: {currentData.rooms.length}
						</p>
						<p className="text-gray-600 dark:text-gray-400">
							Room Types:{" "}
							{currentData.rooms.map((r) => r.roomType).join(", ")}
						</p>
					</div>

					{selectedRenderer === "standard" ? (
						<FloorPlanRenderer
							ref={floorPlanRef}
							data={currentData}
							width={1100}
							height={800}
						/>
					) : (
						<FloorPlanDimensions
							ref={dimensionsRef}
							data={currentData}
							width={1100}
							height={800}
						/>
					)}
				</div>

				<div className="mt-8 bg-gray-100 dark:bg-gray-900 rounded-lg p-6">
					<h3 className="text-xl font-semibold mb-4">Features:</h3>
					<ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
						<li>✅ Interactive zoom and pan with mouse/touch</li>
						<li>✅ Automatic scaling to fit the viewport</li>
						<li>✅ Door indicators on shared walls between rooms</li>
						<li>✅ Room labels with type names</li>
						<li>✅ Grid background for better spatial reference</li>
						<li>✅ Responsive design that works on all screen sizes</li>
					</ul>
				</div>

				<div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
					<h3 className="text-xl font-semibold mb-4 text-blue-900 dark:text-blue-100">
						How It Works:
					</h3>
					<ol className="list-decimal list-inside space-y-2 text-blue-800 dark:text-blue-200">
						<li>
							When the backend fails to generate a floor plan, the frontend
							automatically falls back to this renderer
						</li>
						<li>
							The system generates a simple grid-based layout based on your
							room requirements
						</li>
						<li>
							D3.js renders the floor plan with walls, doors, and room
							labels
						</li>
						<li>You can zoom and pan to explore the design</li>
						<li>
							The floor plan is fully interactive and can be exported as an
							image
						</li>
					</ol>
				</div>
			</div>
		</div>
	);
}

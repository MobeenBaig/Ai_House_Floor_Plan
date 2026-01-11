/**
 * Utility functions for floor plan operations
 */

/**
 * Export SVG floor plan as PNG image
 * @param svgElement - The SVG element to export
 * @param filename - The desired filename (without extension)
 */
export const exportFloorPlanAsPNG = (
	svgElement: SVGSVGElement,
	filename: string = "floor-plan"
) => {
	try {
		// Create a canvas element
		const canvas = document.createElement("canvas");
		const ctx = canvas.getContext("2d");

		if (!ctx) {
			throw new Error("Could not get canvas context");
		}

		// Get SVG dimensions
		const svgRect = svgElement.getBoundingClientRect();
		canvas.width = svgRect.width;
		canvas.height = svgRect.height;

		// Create an image from SVG
		const svgData = new XMLSerializer().serializeToString(svgElement);
		const svgBlob = new Blob([svgData], {
			type: "image/svg+xml;charset=utf-8",
		});
		const url = URL.createObjectURL(svgBlob);

		const img = new Image();
		img.onload = () => {
			// Draw white background
			ctx.fillStyle = "white";
			ctx.fillRect(0, 0, canvas.width, canvas.height);

			// Draw the SVG image
			ctx.drawImage(img, 0, 0);

			// Convert to PNG and download
			canvas.toBlob((blob) => {
				if (blob) {
					const link = document.createElement("a");
					link.download = `${filename}.png`;
					link.href = URL.createObjectURL(blob);
					link.click();
					URL.revokeObjectURL(link.href);
				}
			}, "image/png");

			URL.revokeObjectURL(url);
		};

		img.src = url;
	} catch (error) {
		console.error("Error exporting floor plan:", error);
		throw error;
	}
};

/**
 * Export SVG floor plan as SVG file
 * @param svgElement - The SVG element to export
 * @param filename - The desired filename (without extension)
 */
export const exportFloorPlanAsSVG = (
	svgElement: SVGSVGElement,
	filename: string = "floor-plan"
) => {
	try {
		// Serialize SVG
		const svgData = new XMLSerializer().serializeToString(svgElement);

		// Create blob and download
		const blob = new Blob([svgData], {
			type: "image/svg+xml;charset=utf-8",
		});
		const url = URL.createObjectURL(blob);

		const link = document.createElement("a");
		link.download = `${filename}.svg`;
		link.href = url;
		link.click();

		URL.revokeObjectURL(url);
	} catch (error) {
		console.error("Error exporting floor plan:", error);
		throw error;
	}
};

/**
 * Print floor plan
 * Opens browser print dialog with optimized settings
 */
export const printFloorPlan = () => {
	window.print();
};

/**
 * Calculate total area of all rooms in a floor plan
 * @param rooms - Array of room objects with floorPolygon
 * @returns Total area in square meters
 */
export const calculateTotalArea = (
	rooms: Array<{ floorPolygon: Array<{ x: number; z: number }> }>
): number => {
	return rooms.reduce((total, room) => {
		const area = calculatePolygonArea(room.floorPolygon);
		return total + area;
	}, 0);
};

/**
 * Calculate area of a polygon using the Shoelace formula
 * @param polygon - Array of points {x, z}
 * @returns Area in square meters
 */
export const calculatePolygonArea = (
	polygon: Array<{ x: number; z: number }>
): number => {
	let area = 0;
	const n = polygon.length;

	for (let i = 0; i < n; i++) {
		const j = (i + 1) % n;
		area += polygon[i].x * polygon[j].z;
		area -= polygon[j].x * polygon[i].z;
	}

	return Math.abs(area) / 2;
};

/**
 * Validate floor plan data structure
 * @param data - Floor plan data to validate
 * @returns True if valid, false otherwise
 */
export const validateFloorPlanData = (data: any): boolean => {
	if (!data || typeof data !== "object") {
		return false;
	}

	// Check for rooms array
	if (!Array.isArray(data.rooms) || data.rooms.length === 0) {
		return false;
	}

	// Check each room
	for (const room of data.rooms) {
		if (!room.id || !room.roomType || !Array.isArray(room.floorPolygon)) {
			return false;
		}

		// Check polygon has at least 3 points
		if (room.floorPolygon.length < 3) {
			return false;
		}

		// Check each point has x and z coordinates
		for (const point of room.floorPolygon) {
			if (
				typeof point.x !== "number" ||
				typeof point.z !== "number" ||
				isNaN(point.x) ||
				isNaN(point.z)
			) {
				return false;
			}
		}
	}

	// Check for edges array (optional but should be array if present)
	if (data.edges && !Array.isArray(data.edges)) {
		return false;
	}

	return true;
};

/**
 * Generate a color palette for rooms
 * @param numRooms - Number of rooms
 * @returns Array of color hex codes
 */
export const generateRoomColorPalette = (numRooms: number): string[] => {
	const colors: { [key: string]: string } = {
		LivingRoom: "#8B5CF6", // Purple
		Bedroom: "#3B82F6", // Blue
		Kitchen: "#10B981", // Green
		Bathroom: "#06B6D4", // Cyan
		DiningRoom: "#F59E0B", // Amber
		Office: "#EF4444", // Red
		Garage: "#6B7280", // Gray
		Hallway: "#EC4899", // Pink
	};

	const defaultColors = [
		"#8B5CF6",
		"#3B82F6",
		"#10B981",
		"#06B6D4",
		"#F59E0B",
		"#EF4444",
		"#EC4899",
		"#6366F1",
	];

	return Array.from({ length: numRooms }, (_, i) => defaultColors[i % defaultColors.length]);
};

"use client";

import { useEffect, useRef } from "react";

const FloorPlanCanvas = ({ inputs, variant = "standard", height = 600 }) => {
	const canvasRef = useRef(null);

	// Colors for different room types
	const roomColors = {
		bedroom: "#A7C7E7", // Light blue
		bathroom: "#C3E4D9", // Light teal
		kitchen: "#F9D5CA", // Light salmon
		livingRoom: "#E6E6FA", // Lavender
		diningRoom: "#FFE4B5", // Light orange
		hallway: "#F5F5F5", // Light gray
	};

	// Generate a floor plan based on inputs and variant
	const generateFloorPlan = () => {
		const rooms = [];

		// House dimensions in meters
		const houseWidth = inputs.width;
		const houseLength = inputs.length;

		// Adjust room sizes and positions based on variant
		let hallwayWidth, hallwayLength, roomSizeFactor, livingRoomFactor;

		switch (variant) {
			case "spacious":
				hallwayWidth = Math.min(2.5, houseWidth * 0.18);
				hallwayLength = houseLength * 0.6;
				roomSizeFactor = 1.2;
				livingRoomFactor = 1.4;
				break;
			case "efficient":
				hallwayWidth = Math.min(1.5, houseWidth * 0.12);
				hallwayLength = houseLength * 0.8;
				roomSizeFactor = 0.9;
				livingRoomFactor = 1.0;
				break;
			case "standard":
			default:
				hallwayWidth = Math.min(2, houseWidth * 0.15);
				hallwayLength = houseLength * 0.7;
				roomSizeFactor = 1.0;
				livingRoomFactor = 1.2;
				break;
		}

		// Add hallway in the center
		rooms.push({
			id: "hallway",
			type: "hallway",
			width: hallwayWidth,
			length: hallwayLength,
			x: (houseWidth - hallwayWidth) / 2,
			y: (houseLength - hallwayLength) / 2,
			color: roomColors.hallway,
		});

		// Distribute rooms around the hallway
		let currentX = 0;
		let currentY = 0;

		// Add living rooms on the left side
		for (let i = 0; i < inputs.livingRooms; i++) {
			const roomWidth = houseWidth * 0.4 * livingRoomFactor;
			const roomLength = houseLength * 0.4 * livingRoomFactor;

			rooms.push({
				id: `livingRoom_${i}`,
				type: "livingRoom",
				width: roomWidth,
				length: roomLength,
				x: 0,
				y: currentY,
				color: roomColors.livingRoom,
			});

			currentY += roomLength + 0.2;
		}

		// Reset Y and move X for dining rooms
		currentY = 0;
		currentX = houseWidth * 0.4 + 0.2;

		// Add dining rooms
		for (let i = 0; i < inputs.diningRooms; i++) {
			const roomWidth = houseWidth * 0.3 * roomSizeFactor;
			const roomLength = houseLength * 0.3 * roomSizeFactor;

			rooms.push({
				id: `diningRoom_${i}`,
				type: "diningRoom",
				width: roomWidth,
				length: roomLength,
				x: currentX,
				y: currentY,
				color: roomColors.diningRoom,
			});

			currentY += roomLength + 0.2;
		}

		// Add kitchens
		for (let i = 0; i < inputs.kitchens; i++) {
			const roomWidth = houseWidth * 0.3 * roomSizeFactor;
			const roomLength = houseLength * 0.25 * roomSizeFactor;

			rooms.push({
				id: `kitchen_${i}`,
				type: "kitchen",
				width: roomWidth,
				length: roomLength,
				x: currentX,
				y: currentY,
				color: roomColors.kitchen,
			});

			currentY += roomLength + 0.2;
		}

		// Reset Y and move X for bedrooms and bathrooms
		currentY = 0;
		currentX = houseWidth * 0.7 + 0.2;

		// Add bedrooms
		for (let i = 0; i < inputs.bedrooms; i++) {
			const roomWidth = houseWidth * 0.3 * roomSizeFactor;
			const roomLength = houseLength * 0.25 * roomSizeFactor;

			rooms.push({
				id: `bedroom_${i}`,
				type: "bedroom",
				width: roomWidth,
				length: roomLength,
				x: currentX,
				y: currentY,
				color: roomColors.bedroom,
			});

			currentY += roomLength + 0.2;

			// If we're running out of vertical space, reset Y and move X
			if (currentY + roomLength > houseLength && i < inputs.bedrooms - 1) {
				currentY = 0;
				currentX -= roomWidth + 0.2;
			}
		}

		// Add bathrooms near bedrooms
		currentY = houseLength * 0.6;
		currentX = houseWidth * 0.7 + 0.2;

		for (let i = 0; i < inputs.bathrooms; i++) {
			const roomWidth = houseWidth * 0.15 * roomSizeFactor;
			const roomLength = houseLength * 0.15 * roomSizeFactor;

			rooms.push({
				id: `bathroom_${i}`,
				type: "bathroom",
				width: roomWidth,
				length: roomLength,
				x: currentX,
				y: currentY,
				color: roomColors.bathroom,
			});

			currentX += roomWidth + 0.2;

			// If we're running out of horizontal space, reset X and move Y
			if (currentX + roomWidth > houseWidth && i < inputs.bathrooms - 1) {
				currentX = houseWidth * 0.7 + 0.2;
				currentY += roomLength + 0.2;
			}
		}

		return rooms;
	};

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		// Clear canvas
		ctx.clearRect(0, 0, canvas.width, canvas.height);

		// Set canvas dimensions
		const canvasWidth = canvas.width;
		const canvasHeight = canvas.height;

		// House dimensions in meters
		const houseWidth = inputs.width;
		const houseLength = inputs.length;

		// Calculate scale factor to fit the house in the canvas
		const scaleX = (canvasWidth - 40) / houseWidth;
		const scaleY = (canvasHeight - 40) / houseLength;
		const scale = Math.min(scaleX, scaleY);

		// Draw house outline
		ctx.strokeStyle = "#333";
		ctx.lineWidth = 2;
		ctx.strokeRect(20, 20, houseWidth * scale, houseLength * scale);

		// Generate and draw rooms
		const rooms = generateFloorPlan();

		rooms.forEach((room) => {
			// Draw room
			ctx.fillStyle = room.color;
			ctx.fillRect(
				20 + room.x * scale,
				20 + room.y * scale,
				room.width * scale,
				room.length * scale
			);

			// Draw room outline
			ctx.strokeStyle = "#666";
			ctx.lineWidth = 1;
			ctx.strokeRect(
				20 + room.x * scale,
				20 + room.y * scale,
				room.width * scale,
				room.length * scale
			);

			// Draw room label
			ctx.fillStyle = "#333";
			ctx.font = "12px Arial";
			ctx.textAlign = "center";

			let roomLabel = "";
			switch (room.type) {
				case "bedroom":
					roomLabel = "Bedroom";
					break;
				case "bathroom":
					roomLabel = "Bath";
					break;
				case "kitchen":
					roomLabel = "Kitchen";
					break;
				case "livingRoom":
					roomLabel = "Living";
					break;
				case "diningRoom":
					roomLabel = "Dining";
					break;
				case "hallway":
					roomLabel = "Hall";
					break;
			}

			ctx.fillText(
				roomLabel,
				20 + (room.x + room.width / 2) * scale,
				20 + (room.y + room.length / 2) * scale
			);
		});

		// Draw scale
		ctx.fillStyle = "#333";
		ctx.font = "10px Arial";
		ctx.textAlign = "left";
		ctx.fillText(`0m`, 20, canvasHeight - 5);
		ctx.fillText(`${houseWidth}m`, 20 + houseWidth * scale, canvasHeight - 5);

		// Draw scale line
		ctx.beginPath();
		ctx.moveTo(20, canvasHeight - 10);
		ctx.lineTo(20 + houseWidth * scale, canvasHeight - 10);
		ctx.strokeStyle = "#333";
		ctx.lineWidth = 1;
		ctx.stroke();

		// Draw tick marks
		for (let i = 0; i <= houseWidth; i += 1) {
			ctx.beginPath();
			ctx.moveTo(20 + i * scale, canvasHeight - 10);
			ctx.lineTo(20 + i * scale, canvasHeight - 15);
			ctx.stroke();
		}

		// Add floor indicator if multi-floor
		if (inputs.floors > 1) {
			ctx.fillStyle = "rgba(0,0,0,0.7)";
			ctx.fillRect(canvasWidth - 100, 20, 80, 30);
			ctx.fillStyle = "#fff";
			ctx.font = "14px Arial";
			ctx.textAlign = "center";
			ctx.fillText(`Floor 1 of ${inputs.floors}`, canvasWidth - 60, 40);
		}

		// Add variant watermark
		ctx.fillStyle = "rgba(0,0,0,0.1)";
		ctx.font = "20px Arial";
		ctx.textAlign = "center";
		ctx.fillText(variant.toUpperCase(), canvasWidth / 2, canvasHeight / 2);
	}, [inputs, variant]);

	return (
		<canvas
			ref={canvasRef}
			width={800}
			height={height}
			className="h-auto w-full bg-white"
		/>
	);
};

export { FloorPlanCanvas };

"use client";

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import * as d3 from "d3";

// --- Types ---
interface Point {
	x: number;
	z: number;
}

interface Room {
	id: string;
	roomType: string;
	floorPolygon: Point[];
	area?: number;
}

interface FloorPlanData {
	rooms: Room[];
	edges: [string, string][];
	house_bbox?: {
		minX: number;
		maxX: number;
		minZ: number;
		maxZ: number;
	};
}

interface FloorPlanDimensionsProps {
	data: FloorPlanData;
	width?: number;
	height?: number;
}

export interface FloorPlanDimensionsRef {
	getSVGElement: () => SVGSVGElement | null;
}

// --- Configuration ---
const COLORS = {
	background: "#F9F9F7",
	walls: "#4A4A4A",
	text: "#333333",
	dimText: "#444444",
	areaText: "#888888",
	splitLine: "#888888", // Darker gray for visibility
	roomFills: {
		LivingRoom: "#F2F0E6",
		Kitchen: "#EAECEE",
		Bedroom: "#EFF2F1",
		Bathroom: "#DDE4E8",
		Default: "#FFFFFF",
	} as Record<string, string>,
};

const STYLES = {
	wallThickness: 6,
	doorSize: 0.9,
};

const ROOM_PRIORITY: Record<string, number> = {
	Bathroom: 4,
	Kitchen: 3,
	Bedroom: 2,
	LivingRoom: 1,
	Default: 0,
};

// --- Geometry Helpers ---

function isPointInPolygon(point: Point, polygon: Point[]): boolean {
	const d3Poly = polygon.map((p) => [p.x, p.z] as [number, number]);
	return d3.polygonContains(d3Poly, [point.x, point.z]);
}

function getSegmentOverlap(
	p1: Point,
	p2: Point,
	p3: Point,
	p4: Point
): [Point, Point] | null {
	const TOLERANCE = 0.05;
	const isHorz1 = Math.abs(p1.z - p2.z) < TOLERANCE;
	const isHorz2 = Math.abs(p3.z - p4.z) < TOLERANCE;

	if (isHorz1 !== isHorz2) return null;

	if (isHorz1) {
		if (Math.abs(p1.z - p3.z) > TOLERANCE) return null;
		const min1 = Math.min(p1.x, p2.x);
		const max1 = Math.max(p1.x, p2.x);
		const min2 = Math.min(p3.x, p4.x);
		const max2 = Math.max(p3.x, p4.x);
		const overlapMin = Math.max(min1, min2);
		const overlapMax = Math.min(max1, max2);
		if (overlapMax - overlapMin > TOLERANCE) {
			return [
				{ x: overlapMin, z: p1.z },
				{ x: overlapMax, z: p1.z },
			];
		}
	} else {
		if (Math.abs(p1.x - p3.x) > TOLERANCE) return null;
		const min1 = Math.min(p1.z, p2.z);
		const max1 = Math.max(p1.z, p2.z);
		const min2 = Math.min(p3.z, p4.z);
		const max2 = Math.max(p3.z, p4.z);
		const overlapMin = Math.max(min1, min2);
		const overlapMax = Math.min(max1, max2);
		if (overlapMax - overlapMin > TOLERANCE) {
			return [
				{ x: p1.x, z: overlapMin },
				{ x: p1.x, z: overlapMax },
			];
		}
	}
	return null;
}

// --- Grid merging helpers ---

interface GridRect {
	x: number;
	z: number;
	w: number;
	h: number;
}

function decomposePolygonToMergedRectangles(poly: Point[]): GridRect[] {
	// 1. Get Unique Coordinates
	const uniqueXs = Array.from(
		new Set(poly.map((p) => parseFloat(p.x.toFixed(2))))
	).sort((a, b) => a - b);
	const uniqueZs = Array.from(
		new Set(poly.map((p) => parseFloat(p.z.toFixed(2))))
	).sort((a, b) => a - b);

	// 2. Create Atomic Rectangles (Grid Cells)
	let rects: GridRect[] = [];
	for (let i = 0; i < uniqueXs.length - 1; i++) {
		for (let j = 0; j < uniqueZs.length - 1; j++) {
			const xMin = uniqueXs[i];
			const xMax = uniqueXs[i + 1];
			const zMin = uniqueZs[j];
			const zMax = uniqueZs[j + 1];

			const centerX = (xMin + xMax) / 2;
			const centerZ = (zMin + zMax) / 2;

			if (isPointInPolygon({ x: centerX, z: centerZ }, poly)) {
				rects.push({
					x: xMin,
					z: zMin,
					w: xMax - xMin,
					h: zMax - zMin,
				});
			}
		}
	}

	// 3. Merge Horizontally
	rects.sort((a, b) => {
		if (Math.abs(a.z - b.z) > 0.01) return a.z - b.z;
		return a.x - b.x;
	});

	let mergedH: GridRect[] = [];
	if (rects.length > 0) {
		let current = rects[0];
		for (let i = 1; i < rects.length; i++) {
			const next = rects[i];
			const sameRow = Math.abs(current.z - next.z) < 0.01;
			const sameHeight = Math.abs(current.h - next.h) < 0.01;
			const touches = Math.abs(current.x + current.w - next.x) < 0.01;

			if (sameRow && sameHeight && touches) {
				current.w += next.w;
			} else {
				mergedH.push(current);
				current = next;
			}
		}
		mergedH.push(current);
	}

	// 4. Merge Vertically
	mergedH.sort((a, b) => {
		if (Math.abs(a.x - b.x) > 0.01) return a.x - b.x;
		return a.z - b.z;
	});

	let mergedV: GridRect[] = [];
	if (mergedH.length > 0) {
		let current = mergedH[0];
		for (let i = 1; i < mergedH.length; i++) {
			const next = mergedH[i];
			const sameCol = Math.abs(current.x - next.x) < 0.01;
			const sameWidth = Math.abs(current.w - next.w) < 0.01;
			const touches = Math.abs(current.z + current.h - next.z) < 0.01;

			if (sameCol && sameWidth && touches) {
				current.h += next.h;
			} else {
				mergedV.push(current);
				current = next;
			}
		}
		mergedV.push(current);
	}

	return mergedV;
}

export const FloorPlanDimensions = forwardRef<
	FloorPlanDimensionsRef,
	FloorPlanDimensionsProps
>(({ data, width = 800, height = 800 }, ref) => {
	const svgRef = useRef<SVGSVGElement>(null);

	useImperativeHandle(ref, () => ({
		getSVGElement: () => svgRef.current,
	}));

	useEffect(() => {
		if (!svgRef.current || !data || !data.rooms || data.rooms.length === 0) return;

		const svg = d3.select(svgRef.current);
		svg.selectAll("*").remove();

		// --- 1. Scaling ---
		const allPoints = data.rooms.flatMap((r) => r.floorPolygon);
		const xExtent = d3.extent(allPoints, (d) => d.x) as [number, number];
		const zExtent = d3.extent(allPoints, (d) => d.z) as [number, number];
		const PADDING = 40;
		const dataWidth = xExtent[1] - xExtent[0];
		const dataHeight = zExtent[1] - zExtent[0];
		const scale = Math.min(
			(width - PADDING * 2) / dataWidth,
			(height - PADDING * 2) / dataHeight
		);
		const tx = (x: number) => (x - xExtent[0]) * scale + PADDING;
		const ty = (z: number) => (z - zExtent[0]) * scale + PADDING;

		// --- 2. Defs ---
		const defs = svg.append("defs");
		const pattern = defs
			.append("pattern")
			.attr("id", "tile-pattern-dims")
			.attr("patternUnits", "userSpaceOnUse")
			.attr("width", 10)
			.attr("height", 10);
		pattern
			.append("rect")
			.attr("width", 10)
			.attr("height", 10)
			.attr("fill", COLORS.roomFills.Bathroom);
		pattern
			.append("path")
			.attr("d", "M 10 0 L 0 0 0 10")
			.attr("fill", "none")
			.attr("stroke", "#ffffff")
			.attr("stroke-width", 0.5);
		svg.append("rect")
			.attr("width", "100%")
			.attr("height", "100%")
			.attr("fill", COLORS.background);

		const mainGroup = svg.append("g");
		const zoom = d3
			.zoom<SVGSVGElement, unknown>()
			.scaleExtent([0.5, 5])
			.on("zoom", (event) =>
				mainGroup.attr("transform", event.transform.toString())
			);
		svg.call(zoom as any);

		// --- Z-ORDER GROUPS ---
		const roomGroup = mainGroup.append("g").attr("id", "rooms");
		const splitGroup = mainGroup.append("g").attr("id", "splits");
		const wallGroup = mainGroup.append("g").attr("id", "walls");
		const doorGroup = mainGroup.append("g").attr("id", "doors");
		const labelGroup = mainGroup.append("g").attr("id", "labels");

		// --- 3. LAYER: Rooms ---
		const lineGen = d3
			.line<Point>()
			.x((d) => tx(d.x))
			.y((d) => ty(d.z))
			.curve(d3.curveLinearClosed);

		data.rooms.forEach((room) => {
			const fill =
				room.roomType === "Bathroom"
					? "url(#tile-pattern-dims)"
					: COLORS.roomFills[room.roomType] || COLORS.roomFills.Default;
			roomGroup
				.append("path")
				.datum(room.floorPolygon)
				.attr("d", lineGen)
				.attr("fill", fill)
				.attr("stroke", "none");
		});

		// --- 4. LAYER: Walls ---
		const cornerGroup = mainGroup.append("g").attr("id", "corners");
		const cornerPoints = new Set<string>();
		const removeSegments: { p1: Point; p2: Point }[] = [];
		const livingRooms = data.rooms.filter((r) => r.roomType === "LivingRoom");

		// Shared LivingRoom segments logic
		for (let i = 0; i < livingRooms.length; i++) {
			const r1 = livingRooms[i];
			for (let j = i + 1; j < livingRooms.length; j++) {
				const r2 = livingRooms[j];
				for (let a = 0; a < r1.floorPolygon.length; a++) {
					const p1 = r1.floorPolygon[a];
					const p2 = r1.floorPolygon[(a + 1) % r1.floorPolygon.length];
					for (let b = 0; b < r2.floorPolygon.length; b++) {
						const p3 = r2.floorPolygon[b];
						const p4 = r2.floorPolygon[(b + 1) % r2.floorPolygon.length];
						const overlap = getSegmentOverlap(p1, p2, p3, p4);
						if (overlap)
							removeSegments.push({ p1: overlap[0], p2: overlap[1] });
					}
				}
			}
		}

		data.rooms.forEach((room) => {
			const poly = room.floorPolygon;
			for (let i = 0; i < poly.length; i++) {
				const p1 = poly[i];
				const p2 = poly[(i + 1) % poly.length];
				cornerPoints.add(`${p1.x.toFixed(2)},${p1.z.toFixed(2)}`);

				let isSharedLivingRoomWall = false;
				if (room.roomType === "LivingRoom") {
					for (const sharedSeg of removeSegments) {
						const overlap = getSegmentOverlap(
							p1,
							p2,
							sharedSeg.p1,
							sharedSeg.p2
						);
						if (overlap) {
							isSharedLivingRoomWall = true;
							break;
						}
					}
				}

				if (!isSharedLivingRoomWall) {
					wallGroup
						.append("line")
						.attr("x1", tx(p1.x))
						.attr("y1", ty(p1.z))
						.attr("x2", tx(p2.x))
						.attr("y2", ty(p2.z))
						.attr("stroke", COLORS.walls)
						.attr("stroke-width", STYLES.wallThickness)
						.attr("stroke-linecap", "round");
				}
			}
		});

		removeSegments.forEach((seg) => {
			wallGroup
				.append("line")
				.attr("x1", tx(seg.p1.x))
				.attr("y1", ty(seg.p1.z))
				.attr("x2", tx(seg.p2.x))
				.attr("y2", ty(seg.p2.z))
				.attr("stroke", COLORS.splitLine)
				.attr("stroke-width", 1)
				.attr("stroke-dasharray", "4,4");
		});

		cornerPoints.forEach((key) => {
			const [sx, sz] = key.split(",");
			cornerGroup
				.append("circle")
				.attr("cx", tx(parseFloat(sx)))
				.attr("cy", ty(parseFloat(sz)))
				.attr("r", STYLES.wallThickness / 2)
				.attr("fill", COLORS.walls);
		});

		// --- 5. LAYER: Doors ---
		const processedDoors = new Set<string>();
		data.edges.forEach(([id1, id2]) => {
			const r1 = data.rooms.find((r) => r.id === id1);
			const r2 = data.rooms.find((r) => r.id === id2);
			if (!r1 || !r2) return;

			let bestOverlap: [Point, Point] | null = null;
			let maxLen = -1;

			for (let i = 0; i < r1.floorPolygon.length; i++) {
				const p1 = r1.floorPolygon[i];
				const p2 = r1.floorPolygon[(i + 1) % r1.floorPolygon.length];
				for (let j = 0; j < r2.floorPolygon.length; j++) {
					const p3 = r2.floorPolygon[j];
					const p4 = r2.floorPolygon[(j + 1) % r2.floorPolygon.length];
					const overlap = getSegmentOverlap(p1, p2, p3, p4);
					if (overlap) {
						const len = Math.hypot(
							overlap[1].x - overlap[0].x,
							overlap[1].z - overlap[0].z
						);
						if (len > maxLen) {
							maxLen = len;
							bestOverlap = overlap;
						}
					}
				}
			}

			if (bestOverlap && maxLen > 0.8) {
				const edgeKey = [id1, id2].sort().join("-");
				if (processedDoors.has(edgeKey)) return;
				processedDoors.add(edgeKey);

				const [pStart, pEnd] = bestOverlap;
				const midX = (pStart.x + pEnd.x) / 2;
				const midZ = (pStart.z + pEnd.z) / 2;
				const angle = Math.atan2(pEnd.z - pStart.z, pEnd.x - pStart.x);
				const doorW = STYLES.doorSize * scale;
				const doorX = tx(midX);
				const doorY = ty(midZ);

				const doorContainer = doorGroup
					.append("g")
					.attr(
						"transform",
						`translate(${doorX}, ${doorY}) rotate(${(angle * 180) / Math.PI})`
					);

				doorContainer
					.append("rect")
					.attr("x", -doorW / 2)
					.attr("y", -STYLES.wallThickness / 2)
					.attr("width", doorW)
					.attr("height", STYLES.wallThickness)
					.attr("fill", COLORS.background);

				const p1Val = ROOM_PRIORITY[r1.roomType] || 0;
				const p2Val = ROOM_PRIORITY[r2.roomType] || 0;
				let targetRoom = p1Val >= p2Val ? r1 : r2;
				if (r1.roomType === r2.roomType) targetRoom = r1;

				const dx = pEnd.x - pStart.x;
				const dz = pEnd.z - pStart.z;
				const len = Math.hypot(dx, dz);
				const nx = -dz / len,
					nz = dx / len;
				const testPoint = { x: midX + nx * 0.5, z: midZ + nz * 0.5 };
				const isInside = isPointInPolygon(testPoint, targetRoom.floorPolygon);
				const flipY = isInside ? 1 : -1;

				const doorInner = doorContainer
					.append("g")
					.attr("transform", `scale(1, ${flipY})`);

				const doorSlabThickness = 6;
				doorInner
					.append("rect")
					.attr("x", -doorW / 2)
					.attr("y", -doorSlabThickness / 2)
					.attr("width", doorSlabThickness)
					.attr("height", doorW)
					.attr("fill", "#FFFFFF")
					.attr("stroke", COLORS.walls)
					.attr("stroke-width", 1)
					.attr("transform", `rotate(-90, ${-doorW / 2}, 0)`);

				const jambSize = 4;
				doorContainer
					.append("rect")
					.attr("x", -doorW / 2)
					.attr("y", -STYLES.wallThickness / 2)
					.attr("width", jambSize)
					.attr("height", STYLES.wallThickness)
					.attr("fill", COLORS.walls);
				doorContainer
					.append("rect")
					.attr("x", doorW / 2 - jambSize)
					.attr("y", -STYLES.wallThickness / 2)
					.attr("width", jambSize)
					.attr("height", STYLES.wallThickness)
					.attr("fill", COLORS.walls);
			}
		});

		// --- 6. LAYER: Labels & Split Lines ---
		data.rooms.forEach((room) => {
			const poly = room.floorPolygon;
			// Calculate Room Centroid (for Name)
			const roomCentroid = d3.polygonCentroid(poly.map((p) => [tx(p.x), ty(p.z)]));

			// Decompose
			const mergedRects = decomposePolygonToMergedRectangles(poly);

			// --- COLLISION LOGIC ---
			let overlappingRectIndex = -1;
			let overlapDist = Infinity;
			const COLLISION_THRESHOLD = 40;

			mergedRects.forEach((r, i) => {
				const cx = tx(r.x + r.w / 2);
				const cy = ty(r.z + r.h / 2);
				const dist = Math.hypot(cx - roomCentroid[0], cy - roomCentroid[1]);
				if (dist < COLLISION_THRESHOLD && dist < overlapDist) {
					overlapDist = dist;
					overlappingRectIndex = i;
				}
			});

			const nameYOffset = overlappingRectIndex !== -1 ? -10 : 0;

			const label = labelGroup
				.append("text")
				.attr("x", roomCentroid[0])
				.attr("y", roomCentroid[1])
				.attr("text-anchor", "middle")
				.style("font-family", "'Inter', sans-serif")
				.style("pointer-events", "none");

			label
				.append("tspan")
				.text(room.roomType.toUpperCase())
				.attr("x", roomCentroid[0])
				.attr("dy", `${-0.3 + nameYOffset / 14}em`)
				.attr("y", roomCentroid[1] + nameYOffset)
				.attr("font-size", "12px")
				.attr("font-weight", "600")
				.attr("fill", COLORS.text)
				.attr("letter-spacing", "1px");

			mergedRects.forEach((r, i) => {
				const cx = tx(r.x + r.w / 2);
				const cy = ty(r.z + r.h / 2);
				const subArea = r.w * r.h;
				const dimYOffset = i === overlappingRectIndex ? 12 : 0;

				const dimText = labelGroup
					.append("text")
					.attr("x", cx)
					.attr("y", cy + dimYOffset)
					.attr("text-anchor", "middle")
					.style("font-family", "'Inter', sans-serif")
					.style("pointer-events", "none");

				dimText
					.append("tspan")
					.text(`${r.w.toFixed(1)}m × ${r.h.toFixed(1)}m`)
					.attr("x", cx)
					.attr("dy", "0.3em")
					.attr("font-size", "9px")
					.attr("fill", COLORS.dimText);

				dimText
					.append("tspan")
					.text(`${subArea.toFixed(1)} m²`)
					.attr("x", cx)
					.attr("dy", "1.4em")
					.attr("font-size", "9px")
					.attr("font-weight", "400")
					.attr("fill", COLORS.areaText);
			});

			// --- DOTTED LINES: PAIRWISE CHECK ---
			// Instead of edge counting, compare every pair of merged rects to find adjacency.
			const TOLERANCE = 0.02;

			for (let i = 0; i < mergedRects.length; i++) {
				for (let j = i + 1; j < mergedRects.length; j++) {
					const r1 = mergedRects[i];
					const r2 = mergedRects[j];

					// 1. Check Horizontal Boundary (Vertical Line)
					// r1 is Left, r2 is Right OR r2 is Left, r1 is Right
					const touchV_1 = Math.abs(r1.x + r1.w - r2.x) < TOLERANCE;
					const touchV_2 = Math.abs(r2.x + r2.w - r1.x) < TOLERANCE;

					if (touchV_1 || touchV_2) {
						// Check if they share Z-range
						const zStart = Math.max(r1.z, r2.z);
						const zEnd = Math.min(r1.z + r1.h, r2.z + r2.h);
						if (zEnd - zStart > TOLERANCE) {
							const sharedX = touchV_1 ? r2.x : r1.x; // boundary X
							splitGroup
								.append("line")
								.attr("x1", tx(sharedX))
								.attr("y1", ty(zStart))
								.attr("x2", tx(sharedX))
								.attr("y2", ty(zEnd))
								.attr("stroke", COLORS.splitLine)
								.attr("stroke-width", 1)
								.attr("stroke-dasharray", "4,4");
						}
					}

					// 2. Check Vertical Boundary (Horizontal Line)
					// r1 is Top, r2 is Bottom OR r2 is Top, r1 is Bottom
					const touchH_1 = Math.abs(r1.z + r1.h - r2.z) < TOLERANCE;
					const touchH_2 = Math.abs(r2.z + r2.h - r1.z) < TOLERANCE;

					if (touchH_1 || touchH_2) {
						// Check if they share X-range
						const xStart = Math.max(r1.x, r2.x);
						const xEnd = Math.min(r1.x + r1.w, r2.x + r2.w);
						if (xEnd - xStart > TOLERANCE) {
							const sharedZ = touchH_1 ? r2.z : r1.z; // boundary Z
							splitGroup
								.append("line")
								.attr("x1", tx(xStart))
								.attr("y1", ty(sharedZ))
								.attr("x2", tx(xEnd))
								.attr("y2", ty(sharedZ))
								.attr("stroke", COLORS.splitLine)
								.attr("stroke-width", 1)
								.attr("stroke-dasharray", "4,4");
						}
					}
				}
			}
		});
	}, [data, width, height]);

	return (
		<div className="w-full h-full flex items-center justify-center bg-gray-50 border rounded-xl overflow-hidden shadow-sm">
			<svg
				ref={svgRef}
				width={width}
				height={height}
				style={{ maxWidth: "100%", height: "auto" }}
			/>
		</div>
	);
});

FloorPlanDimensions.displayName = "FloorPlanDimensions";

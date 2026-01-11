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

interface FloorPlanRendererProps {
	data: FloorPlanData;
	width?: number;
	height?: number;
}

export interface FloorPlanRendererRef {
	getSVGElement: () => SVGSVGElement | null;
}

// --- Configuration ---
const COLORS = {
	background: "#F9F9F7",
	walls: "#4A4A4A",
	text: "#333333",
	doorCurve: "#888888",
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

// Priority: Door swings INTO the room with higher priority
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

// Check if two scalar ranges [min1, max1] and [min2, max2] overlap
function getRangeOverlap(
	min1: number,
	max1: number,
	min2: number,
	max2: number
): [number, number] | null {
	const overlapMin = Math.max(min1, min2);
	const overlapMax = Math.min(max1, max2);
	if (overlapMax - overlapMin > 0.05) {
		// Tolerance
		return [overlapMin, overlapMax];
	}
	return null;
}

// Returns the segment of p1-p2 that is overlapped by p3-p4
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
		if (Math.abs(p1.z - p3.z) > TOLERANCE) return null; // Parallel but different Z
		const range = getRangeOverlap(
			Math.min(p1.x, p2.x),
			Math.max(p1.x, p2.x),
			Math.min(p3.x, p4.x),
			Math.max(p3.x, p4.x)
		);
		if (range)
			return [
				{ x: range[0], z: p1.z },
				{ x: range[1], z: p1.z },
			];
	} else {
		if (Math.abs(p1.x - p3.x) > TOLERANCE) return null; // Parallel but different X
		const range = getRangeOverlap(
			Math.min(p1.z, p2.z),
			Math.max(p1.z, p2.z),
			Math.min(p3.z, p4.z),
			Math.max(p3.z, p4.z)
		);
		if (range)
			return [
				{ x: p1.x, z: range[0] },
				{ x: p1.x, z: range[1] },
			];
	}
	return null;
}

// Subtracts 'sub' segment from 'main' segment. Returns array of segments (0, 1, or 2).
function subtractSegment(
	main: { p1: Point; p2: Point },
	sub: { p1: Point; p2: Point }
): { p1: Point; p2: Point }[] {
	const TOLERANCE = 0.05;
	const isHorz = Math.abs(main.p1.z - main.p2.z) < TOLERANCE;

	// Helper to sort points
	const sort = (a: Point, b: Point) => (isHorz ? a.x - b.x : a.z - b.z);

	// Normalize main direction
	let mStart = main.p1;
	let mEnd = main.p2;
	if (sort(mStart, mEnd) > 0) [mStart, mEnd] = [mEnd, mStart];

	// Normalize sub direction
	let sStart = sub.p1;
	let sEnd = sub.p2;
	if (sort(sStart, sEnd) > 0) [sStart, sEnd] = [sEnd, sStart];

	// Check bounds
	const mainMin = isHorz ? mStart.x : mStart.z;
	const mainMax = isHorz ? mEnd.x : mEnd.z;
	const subMin = isHorz ? sStart.x : sStart.z;
	const subMax = isHorz ? sEnd.x : sEnd.z;

	// No overlap logic handled by caller usually, but safety check:
	if (subMax <= mainMin + TOLERANCE || subMin >= mainMax - TOLERANCE) return [main];

	const result: { p1: Point; p2: Point }[] = [];

	// Left/Top Remainder
	if (subMin > mainMin + TOLERANCE) {
		result.push({
			p1: mStart,
			p2: isHorz ? { x: subMin, z: mStart.z } : { x: mStart.x, z: subMin },
		});
	}

	// Right/Bottom Remainder
	if (subMax < mainMax - TOLERANCE) {
		result.push({
			p1: isHorz ? { x: subMax, z: mEnd.z } : { x: mEnd.x, z: subMax },
			p2: mEnd,
		});
	}

	return result;
}

export const FloorPlanRenderer = forwardRef<FloorPlanRendererRef, FloorPlanRendererProps>(
	({ data, width = 800, height = 800 }, ref) => {
		const svgRef = useRef<SVGSVGElement>(null);

		useImperativeHandle(ref, () => ({
			getSVGElement: () => svgRef.current,
		}));

		useEffect(() => {
			if (!svgRef.current || !data || !data.rooms || data.rooms.length === 0)
				return;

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
				.attr("id", "tile-pattern")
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
				.on("zoom", (event) => {
					mainGroup.attr("transform", event.transform.toString());
				});
			svg.call(zoom as any);

			// --- 3. LAYER: Rooms ---
			const roomGroup = mainGroup.append("g").attr("id", "rooms");
			const lineGen = d3
				.line<Point>()
				.x((d) => tx(d.x))
				.y((d) => ty(d.z))
				.curve(d3.curveLinearClosed);

			data.rooms.forEach((room) => {
				const fill =
					room.roomType === "Bathroom"
						? "url(#tile-pattern)"
						: COLORS.roomFills[room.roomType] || COLORS.roomFills.Default;
				roomGroup
					.append("path")
					.datum(room.floorPolygon)
					.attr("d", lineGen)
					.attr("fill", fill)
					.attr("stroke", "none");
			});

			// --- 4. LAYER: Smart Walls ---
			const wallGroup = mainGroup.append("g").attr("id", "walls");
			const cornerGroup = mainGroup.append("g").attr("id", "corners");

			const cornerPoints = new Set<string>();

			// A. Identify "Remove Zones" (Shared segments between two Living Rooms)
			const removeSegments: { p1: Point; p2: Point }[] = [];
			const livingRooms = data.rooms.filter((r) => r.roomType === "LivingRoom");

			for (let i = 0; i < livingRooms.length; i++) {
				const r1 = livingRooms[i];
				const poly1 = r1.floorPolygon;
				for (let j = i + 1; j < livingRooms.length; j++) {
					const r2 = livingRooms[j];
					const poly2 = r2.floorPolygon;

					// Check every edge against every edge
					for (let a = 0; a < poly1.length; a++) {
						const p1 = poly1[a];
						const p2 = poly1[(a + 1) % poly1.length];

						for (let b = 0; b < poly2.length; b++) {
							const p3 = poly2[b];
							const p4 = poly2[(b + 1) % poly2.length];

							const overlap = getSegmentOverlap(p1, p2, p3, p4);
							if (overlap) {
								removeSegments.push({ p1: overlap[0], p2: overlap[1] });
							}
						}
					}
				}
			}

			// B. Process Walls: Draw everything, but subtract "Remove Zones"
			data.rooms.forEach((room) => {
				const poly = room.floorPolygon;

				for (let i = 0; i < poly.length; i++) {
					const p1 = poly[i];
					const p2 = poly[(i + 1) % poly.length];

					// Register Corner
					cornerPoints.add(`${p1.x.toFixed(2)},${p1.z.toFixed(2)}`);

					// If it's NOT a Living Room, simply draw the wall (we rely on simple overdraw for non-living walls)
					// But to prevent double-thick walls where a Living Room touches a Bedroom, we handle overlap carefully.
					// Simpler approach: If current room is LivingRoom, perform subtraction logic.
					// If not, draw standard. (Caveat: Bedroom wall shared with LivingRoom will still be drawn by Bedroom).

					let segmentsToDraw = [{ p1, p2 }];

					if (room.roomType === "LivingRoom") {
						// Check against all removeSegments
						removeSegments.forEach((rem) => {
							const nextSegments: { p1: Point; p2: Point }[] = [];
							segmentsToDraw.forEach((seg) => {
								const overlap = getSegmentOverlap(
									seg.p1,
									seg.p2,
									rem.p1,
									rem.p2
								);
								if (overlap) {
									// If there is an overlap, subtract it
									const result = subtractSegment(seg, {
										p1: overlap[0],
										p2: overlap[1],
									});
									nextSegments.push(...result);
								} else {
									nextSegments.push(seg);
								}
							});
							segmentsToDraw = nextSegments;
						});
					}

					// Draw resulting segments
					segmentsToDraw.forEach((seg) => {
						// De-duplication check: Don't draw if a neighbor already drew this exact segment?
						// For simplicity in this logic, we allow overdraw (e.g. Bedroom draws on top of LivingRoom wall)
						// because SVG stroke alignment handles it reasonably well with round caps.

						wallGroup
							.append("line")
							.attr("x1", tx(seg.p1.x))
							.attr("y1", ty(seg.p1.z))
							.attr("x2", tx(seg.p2.x))
							.attr("y2", ty(seg.p2.z))
							.attr("stroke", COLORS.walls)
							.attr("stroke-width", STYLES.wallThickness)
							.attr("stroke-linecap", "round");
					});
				}
			});

			// --- 4.5 Corners ---
			cornerPoints.forEach((key) => {
				const [sx, sz] = key.split(",");
				const cx = tx(parseFloat(sx));
				const cy = ty(parseFloat(sz));
				cornerGroup
					.append("circle")
					.attr("cx", cx)
					.attr("cy", cy)
					.attr("r", STYLES.wallThickness / 2)
					.attr("fill", COLORS.walls);
			});

			// --- 5. LAYER: Doors ---
			const doorGroup = mainGroup.append("g").attr("id", "doors");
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
					const nx = -dz / len;
					const nz = dx / len;
					const testPoint = { x: midX + nx * 0.5, z: midZ + nz * 0.5 };
					const isInside = isPointInPolygon(testPoint, targetRoom.floorPolygon);
					const flipY = isInside ? 1 : -1;

					const doorInner = doorContainer
						.append("g")
						.attr("transform", `scale(1, ${flipY})`);

					// Tight arc settings
					const doorSlabThickness = 6;
					const arcRadius = doorW - doorSlabThickness / 2;
					const arcGen = d3
						.arc()
						.innerRadius(arcRadius)
						.outerRadius(arcRadius)
						.startAngle(Math.PI / 2 + 0.1)
						.endAngle(Math.PI - 0.1);

					doorInner
						.append("path")
						.attr("d", arcGen as any)
						.attr("transform", `translate(${-doorW / 2}, 0)`)
						.attr("fill", "none")
						.attr("stroke", COLORS.doorCurve)
						.attr("stroke-width", 1.5)
						.attr("stroke-dasharray", "4,4");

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

			// --- 6. LAYER: Labels ---
			const textGroup = mainGroup.append("g").attr("id", "labels");
			data.rooms.forEach((room) => {
				const centroid = d3.polygonCentroid(
					room.floorPolygon.map((p) => [tx(p.x), ty(p.z)])
				);
				const areaVal = Math.abs(
					d3.polygonArea(room.floorPolygon.map((p) => [p.x, p.z]))
				);
				const label = textGroup
					.append("text")
					.attr("x", centroid[0])
					.attr("y", centroid[1])
					.attr("text-anchor", "middle")
					.style("font-family", "'Inter', sans-serif")
					.style("pointer-events", "none");
				label
					.append("tspan")
					.text(room.roomType.toUpperCase())
					.attr("x", centroid[0])
					.attr("dy", "-0.2em")
					.attr("font-size", "12px")
					.attr("font-weight", "600")
					.attr("fill", COLORS.text)
					.attr("letter-spacing", "1px");
				label
					.append("tspan")
					.text(`${Math.round(areaVal)} m²`)
					.attr("x", centroid[0])
					.attr("dy", "1.4em")
					.attr("font-size", "10px")
					.attr("font-weight", "400")
					.attr("fill", "#888");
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
	}
);

FloorPlanRenderer.displayName = "FloorPlanRenderer";

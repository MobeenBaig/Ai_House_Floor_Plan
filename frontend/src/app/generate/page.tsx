"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";
import { DEFAULT_DIMENSIONS } from "@/lib/utils";
import { useSidebar } from "@/contexts/sidebar-context";
import { GeneratedContent } from "@/components/Generate/GeneratedContent";
import { HistorySidebar } from "@/components/Generate/HistorySidebar";
import { DesignerSidebar } from "@/components/Generate/DesignerSidebar";

interface Inputs {
	width: number;
	length: number;
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
	floorPlanImageUrl?: string | null;
	floorPlanImageCloudinaryUrl?: string | null;
	floorPlanLayout?: any;
}

interface FloorPlan extends Inputs {
	id: number;
	color: string;
}

// Generate a simple fallback floor plan layout when backend fails
const generateFallbackLayout = (inputs: Inputs) => {
	const { width, length, bedrooms, bathrooms, kitchens, livingRooms } = inputs;

	// Calculate room dimensions
	const totalRooms = bedrooms + bathrooms + kitchens + livingRooms;
	const avgRoomArea = (width * length) / totalRooms;
	const roomWidth = Math.sqrt(avgRoomArea);

	const rooms = [];
	const edges: [string, string][] = [];
	let currentX = 0;
	let currentZ = 0;

	// Generate living rooms
	for (let i = 0; i < livingRooms; i++) {
		const roomId = `livingroom_${String(i + 1).padStart(2, "0")}`;
		const w = Math.min(roomWidth * 1.5, width - currentX);
		const h = Math.min(roomWidth * 1.2, length - currentZ);

		rooms.push({
			id: roomId,
			roomType: "LivingRoom",
			floorPolygon: [
				{ x: currentX, z: currentZ },
				{ x: currentX + w, z: currentZ },
				{ x: currentX + w, z: currentZ + h },
				{ x: currentX, z: currentZ + h },
			],
		});

		currentX += w;
		if (currentX >= width) {
			currentX = 0;
			currentZ += h;
		}
	}

	// Generate kitchens
	for (let i = 0; i < kitchens; i++) {
		const roomId = `kitchen_${String(i + 1).padStart(2, "0")}`;
		const w = Math.min(roomWidth, width - currentX);
		const h = Math.min(roomWidth, length - currentZ);

		rooms.push({
			id: roomId,
			roomType: "Kitchen",
			floorPolygon: [
				{ x: currentX, z: currentZ },
				{ x: currentX + w, z: currentZ },
				{ x: currentX + w, z: currentZ + h },
				{ x: currentX, z: currentZ + h },
			],
		});

		if (rooms.length > 1) {
			edges.push([rooms[rooms.length - 2].id, roomId]);
		}

		currentX += w;
		if (currentX >= width) {
			currentX = 0;
			currentZ += h;
		}
	}

	// Generate bedrooms
	for (let i = 0; i < bedrooms; i++) {
		const roomId = `bedroom_${String(i + 1).padStart(2, "0")}`;
		const w = Math.min(roomWidth, width - currentX);
		const h = Math.min(roomWidth, length - currentZ);

		rooms.push({
			id: roomId,
			roomType: "Bedroom",
			floorPolygon: [
				{ x: currentX, z: currentZ },
				{ x: currentX + w, z: currentZ },
				{ x: currentX + w, z: currentZ + h },
				{ x: currentX, z: currentZ + h },
			],
		});

		if (rooms.length > 1) {
			edges.push([rooms[rooms.length - 2].id, roomId]);
		}

		currentX += w;
		if (currentX >= width) {
			currentX = 0;
			currentZ += h;
		}
	}

	// Generate bathrooms
	for (let i = 0; i < bathrooms; i++) {
		const roomId = `bathroom_${String(i + 1).padStart(2, "0")}`;
		const w = Math.min(roomWidth * 0.7, width - currentX);
		const h = Math.min(roomWidth * 0.7, length - currentZ);

		rooms.push({
			id: roomId,
			roomType: "Bathroom",
			floorPolygon: [
				{ x: currentX, z: currentZ },
				{ x: currentX + w, z: currentZ },
				{ x: currentX + w, z: currentZ + h },
				{ x: currentX, z: currentZ + h },
			],
		});

		if (rooms.length > 1) {
			edges.push([rooms[rooms.length - 2].id, roomId]);
		}

		currentX += w;
		if (currentX >= width) {
			currentX = 0;
			currentZ += h;
		}
	}

	return { rooms, edges };
};

const FloorPlanCreator = () => {
	const [showResults, setShowResults] = useState(false);
	const [isGenerating, setIsGenerating] = useState(false);
	const { data: session } = useSession();
	const {
		historySidebarOpen,
		setHistorySidebarOpen,
		designSidebarOpen,
		setDesignSidebarOpen,
	} = useSidebar();
	const [isMobile, setIsMobile] = useState(false);
	const [apiResponse, setApiResponse] = useState<Inputs | null>(null);
	const [selectedUnit, setSelectedUnit] = useState<string>("m²");
	const [inputs, setInputs] = useState<Inputs>(() => {
		const defaults =
			DEFAULT_DIMENSIONS[selectedUnit as keyof typeof DEFAULT_DIMENSIONS];
		return {
			width: defaults.width,
			length: defaults.length,
			bedrooms: 3,
			bathrooms: 2,
			kitchens: 1,
			livingRooms: 1,
		};
	});

	// Check if mobile on mount and when window resizes
	useEffect(() => {
		const checkIfMobile = () => {
			const width = window.innerWidth;
			setIsMobile(width < 1024);

			if (width < 1024) {
				// Mobile/tablet: close both sidebars
				setDesignSidebarOpen(false);
				setHistorySidebarOpen(false);
			} else if (width >= 1024 && width <= 1260) {
				// Small desktop: start with sidebars collapsed
				setDesignSidebarOpen(false);
				setHistorySidebarOpen(false);
			}
		};

		checkIfMobile();
		window.addEventListener("resize", checkIfMobile);

		return () => {
			window.removeEventListener("resize", checkIfMobile);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Generate single floor plan design
	// If showing results AND we have API response, use it. Otherwise use live inputs for real-time editing
	const baseData = showResults && apiResponse ? apiResponse : inputs;
	const floorPlan: FloorPlan = {
		...baseData,
		id: 1,
		color: "from-purple-500 to-fuchsia-500",
	};

	const handleInputChange = (field: keyof Inputs, value: number) => {
		setInputs((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSliderChange = (field: keyof Inputs, value: number[]) => {
		setInputs((prev) => ({
			...prev,
			[field]: value[0],
		}));
	};

	const handleSelectHistory = (historyItem: any) => {
		// Load the history item data into inputs
		setInputs({
			width: historyItem.width,
			length: historyItem.length,
			bedrooms: historyItem.bedrooms,
			bathrooms: historyItem.bathrooms,
			kitchens: historyItem.kitchens,
			livingRooms: historyItem.livingRooms,
		});
		// Set as API response to show in results, mapping imageUrl to floorPlanImageCloudinaryUrl
		setApiResponse({
			...historyItem,
			floorPlanImageCloudinaryUrl: historyItem.imageUrl,
			floorPlanLayout: historyItem.floorPlanLayout || null,
		});
		setShowResults(true);
	};

	const handleSubmit = async (e?: React.FormEvent) => {
		if (e) e.preventDefault();
		setIsGenerating(true);

		try {
			// inputs.width and inputs.length are already in meters
			// (DesignerSidebar converts ft to meters internally)
			const dataToSend = {
				...inputs,
			};

			console.log("========== INPUT DATA FOR API ==========");
			console.log("Selected Unit:", selectedUnit);
			console.log("Original Inputs (already in meters):", inputs);
			console.log("Data to Send (in meters):", dataToSend);
			console.log("");
			console.log("JSON Format for API:");
			console.log(JSON.stringify(dataToSend, null, 2));
			console.log("===============================================");
			console.log("");
			console.log("Sending to Next.js API Route: /api/generate");
			console.log("================================================");

			// Send data to Next.js API route (which proxies to FastAPI)
			const apiResponse = await fetch("/api/generate", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(dataToSend),
			});

			console.log("========== API STATUS ==========");
			console.log("Status Code:", apiResponse.status);
			console.log("Status Text:", apiResponse.statusText);
			console.log("========================================");

			if (!apiResponse.ok) {
				let errorMessage =
					"Unable to generate your floor plan. Please try again.";
				let errorDetails = "";

				try {
					const errorData = await apiResponse.json();
					errorDetails = errorData.message || errorData.error || "";
				} catch {
					// If we can't parse JSON, use text response
					const txt = await apiResponse.text();
					errorDetails = txt || apiResponse.statusText;
				}

				// Provide specific error messages based on status codes
				switch (apiResponse.status) {
					case 400:
						errorMessage =
							"Invalid floor plan parameters. Please check your dimensions and room counts.";
						break;
					case 401:
						errorMessage =
							"Authentication required. Please log in to continue.";
						break;
					case 403:
						errorMessage =
							"Access denied. You don't have permission to generate floor plans.";
						break;
					case 404:
						errorMessage =
							"Floor plan generation service is currently unavailable.";
						break;
					case 429:
						errorMessage =
							"Too many requests. Please wait a moment before trying again.";
						break;
					case 500:
					case 502:
					case 503:
					case 504:
						errorMessage =
							"Server is temporarily unavailable. Please try again in a few minutes.";
						break;
					default:
						if (errorDetails) {
							errorMessage = `Generation failed: ${errorDetails}`;
						}
				}

				console.error("========== API ERROR ==========");
				console.error("Status:", apiResponse.status);
				console.error("Message:", errorMessage);
				console.error("Details:", errorDetails);
				console.error("======================================");

				toast.error(errorMessage, {
					duration: 6000,
					position: "top-center",
					style: {
						padding: "20px",
						borderRadius: "12px",
						background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
						color: "#fff",
						border: "1px solid #f87171",
						boxShadow: "0 10px 25px rgba(220, 38, 38, 0.3)",
						fontSize: "14px",
						fontWeight: "500",
						maxWidth: "400px",
					},
					icon: "🚫",
				});

				// For now, use the input data as mock response so UI still works
				console.log(
					"Using input data as fallback with generated floor plan layout..."
				);
				// Generate a simple fallback floor plan layout based on inputs
				const fallbackLayout = generateFallbackLayout(dataToSend);
				setApiResponse({ ...dataToSend, floorPlanLayout: fallbackLayout });
				return;
			}

			const responseData = await apiResponse.json();
			console.log("========== API RESPONSE ==========");
			console.log("Full Response:", responseData);
			console.log("========================================");

			// Check if we have Gradio floor plan layout
			if (responseData.floorPlanLayout) {
				console.log("🎨 GRADIO FLOOR PLAN LAYOUT:");
				console.log("Total Rooms:", responseData.floorPlanLayout.total_rooms);
				console.log("Rooms:", responseData.floorPlanLayout.rooms);
				console.log("Edges:", responseData.floorPlanLayout.edges);
				console.log("========================================");
			}

			// Extract floor plan data from response
			const floorPlanData = {
				width: responseData.width,
				length: responseData.length,
				bedrooms: responseData.bedrooms,
				bathrooms: responseData.bathrooms,
				kitchens: responseData.kitchens,
				livingRooms: responseData.livingRooms,
				floorPlanLayout: responseData.floorPlanLayout, // Include Gradio layout
				floorPlanImageUrl: responseData.floorPlanImageUrl, // Include image URL from FastAPI
				floorPlanImageCloudinaryUrl:
					responseData.floorPlanImageCloudinaryUrl || null,
			};

			// Convert response back to selected unit if needed (m to ft: multiply by 3.28084)
			const convertedResponse = {
				...floorPlanData,
				width:
					selectedUnit === "ft²"
						? floorPlanData.width * 3.28084
						: floorPlanData.width,
				length:
					selectedUnit === "ft²"
						? floorPlanData.length * 3.28084
						: floorPlanData.length,
			};

			// Store the API response to display on the page
			setApiResponse(convertedResponse); // Note: We no longer automatically save to MongoDB here
			// User must click "Save All Designs" button to save to history
		} catch (err) {
			console.error("Error in handleSubmit:", err);

			let errorMessage =
				"An unexpected error occurred while generating your floor plan.";

			// Provide specific error messages for common network issues
			if (err instanceof TypeError && err.message.includes("fetch")) {
				errorMessage =
					"Network connection failed. Please check your internet connection and try again.";
			} else if (err instanceof Error) {
				// Handle specific error types
				if (err.message.includes("timeout")) {
					errorMessage =
						"Request timed out. The generation service may be busy. Please try again.";
				} else if (err.message.includes("JSON")) {
					errorMessage = "Invalid response from server. Please try again.";
				}
			}

			toast.error(errorMessage, {
				duration: 6000,
				position: "top-center",
				style: {
					padding: "20px",
					borderRadius: "12px",
					background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
					color: "#fff",
					border: "1px solid #f87171",
					boxShadow: "0 10px 25px rgba(220, 38, 38, 0.3)",
					fontSize: "14px",
					fontWeight: "500",
					maxWidth: "400px",
				},
				icon: "⚠️",
			});
		} finally {
			// Show results after a short delay
			setTimeout(() => {
				setIsGenerating(false);
				setShowResults(true);
				// Close both sidebars when results are shown
				setDesignSidebarOpen(false);
				setHistorySidebarOpen(false);
			}, 800);
		}
	};

	const handleSaveAllDesigns = async () => {
		if (!apiResponse) {
			console.error("No design to save");
			return;
		}

		// Check if user is logged in
		if (!session) {
			console.error("No session found - user not logged in");
			toast.error("Please log in to save your floor plan designs", {
				duration: 5000,
				position: "top-center",
				style: {
					padding: "20px",
					borderRadius: "12px",
					background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
					color: "#fff",
					border: "1px solid #fbbf24",
					boxShadow: "0 10px 25px rgba(245, 158, 11, 0.3)",
					fontSize: "14px",
					fontWeight: "500",
					maxWidth: "400px",
				},
				icon: "🔐",
			});
			return;
		}

		console.log("Session found:", session);
		console.log("User ID:", session.user?.id);

		try {
			// Convert current display values back to meters before saving
			const dataToSave = {
				width:
					selectedUnit === "ft²"
						? apiResponse.width / 3.28084
						: apiResponse.width,
				length:
					selectedUnit === "ft²"
						? apiResponse.length / 3.28084
						: apiResponse.length,
				bedrooms: apiResponse.bedrooms,
				bathrooms: apiResponse.bathrooms,
				kitchens: apiResponse.kitchens,
				livingRooms: apiResponse.livingRooms,
				totalArea:
					(selectedUnit === "ft²"
						? apiResponse.width / 3.28084
						: apiResponse.width) *
					(selectedUnit === "ft²"
						? apiResponse.length / 3.28084
						: apiResponse.length),
				generatedAt: new Date().toISOString(),
				message: `Floor plan generated for ${apiResponse.width.toFixed(
					1
				)} x ${apiResponse.length.toFixed(1)} ${selectedUnit === "ft²" ? "ft" : "m"} area`,
				imageUrl: apiResponse.floorPlanImageCloudinaryUrl || null,
				floorPlanLayout: apiResponse.floorPlanLayout || null,
			};

			console.log("Final data to save:", dataToSave);

			const response = await fetch("/api/plans", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(dataToSave),
			});

			console.log("Response status:", response.status);
			console.log("Response ok:", response.ok);

			if (!response.ok) {
				const txt = await response.text();
				console.error("MongoDB save failed:", response.status, txt);
				throw new Error(`Failed to save design: ${txt}`);
			}

			const savedData = await response.json();
			console.log("Design saved to MongoDB:", savedData);
			toast.success("Your floor plan design has been saved successfully!", {
				duration: 4000,
				position: "top-center",
				style: {
					padding: "20px",
					borderRadius: "12px",
					background:
						"linear-gradient(135deg, rgb(168, 85, 247) 0%, rgb(6, 182, 212) 100%)",
					color: "#fff",
					border: "1px solid rgba(168, 85, 247, 0.5)",
					boxShadow: "0 10px 25px rgba(168, 85, 247, 0.3)",
					fontSize: "14px",
					fontWeight: "500",
					maxWidth: "400px",
				},
				icon: "✅",
			});
		} catch (err) {
			console.error("Error saving design:", err);

			let errorMessage = "Failed to save your design. Please try again.";

			if (err instanceof Error) {
				if (err.message.includes("network") || err.message.includes("fetch")) {
					errorMessage =
						"Network error while saving. Please check your connection and try again.";
				} else {
					errorMessage = `Save failed: ${err.message}`;
				}
			}

			toast.error(errorMessage, {
				duration: 5000,
				position: "top-center",
				style: {
					padding: "20px",
					borderRadius: "12px",
					background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
					color: "#fff",
					border: "1px solid #f87171",
					boxShadow: "0 10px 25px rgba(220, 38, 38, 0.3)",
					fontSize: "14px",
					fontWeight: "500",
					maxWidth: "400px",
				},
				icon: "💾",
			});
		}
	};

	return (
		<div className="min-h-screen bg-background text-foreground overflow-hidden">
			<Toaster />
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>

			<div className="relative z-10 flex h-screen pt-16 overflow-hidden">
				{/* History Sidebar - Left */}
				<HistorySidebar
					isOpen={historySidebarOpen}
					setIsOpen={setHistorySidebarOpen}
					isMobile={isMobile}
					onSelectHistory={handleSelectHistory}
				/>

				{/* Main Content - has its own scrollbar */}
				<GeneratedContent
					historySidebarOpen={historySidebarOpen}
					isMobile={isMobile}
					designSidebarOpen={designSidebarOpen}
					showResults={showResults}
					floorPlan={floorPlan}
					setShowResults={setShowResults}
					inputs={inputs}
					setDesignSidebarOpen={setDesignSidebarOpen}
					selectedUnit={selectedUnit}
					onSaveAllDesigns={handleSaveAllDesigns}
				/>

				{/* Right Sidebar */}
				<DesignerSidebar
					inputs={inputs}
					handleInputChange={handleInputChange}
					handleSliderChange={handleSliderChange}
					handleSubmit={handleSubmit}
					isGenerating={isGenerating}
					sidebarOpen={designSidebarOpen}
					setSidebarOpen={setDesignSidebarOpen}
					isMobile={isMobile}
					selectedUnit={selectedUnit}
					setSelectedUnit={setSelectedUnit}
				/>
			</div>
		</div>
	);
};

export default FloorPlanCreator;

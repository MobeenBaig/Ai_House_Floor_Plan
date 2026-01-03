"use client";

import { motion, AnimatePresence } from "framer-motion";
import * as React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, History, Clock, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/sidebar-context";

interface FloorPlanHistoryItem {
	id: string;
	title?: string;
	width: number;
	length: number;
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
	totalArea: number;
	createdAt: string;
}

interface HistorySidebarProps {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
	isMobile: boolean;
	onSelectHistory: (item: FloorPlanHistoryItem) => void;
}

export function HistorySidebar({
	isOpen,
	setIsOpen,
	isMobile,
	onSelectHistory,
}: HistorySidebarProps) {
	const { data: session, status } = useSession();
	const { toggleHistorySidebar } = useSidebar();
	const [history, setHistory] = useState<FloorPlanHistoryItem[]>([]);
	const [loading, setLoading] = useState(false);
	const [isInitialLoad, setIsInitialLoad] = useState(true);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [itemToDelete, setItemToDelete] = useState<string | null>(null);

	const toggleSidebar = () => {
		toggleHistorySidebar();
	};

	const sidebarVariants = {
		expanded: { width: "288px" }, // w-72
		collapsed: { width: "73px" },
	};

	// For mobile, calculate full width minus some padding
	const mobileWidth =
		typeof window !== "undefined" ? `${window.innerWidth}px` : "100vw";

	// Set initial load to false once session status is resolved
	useEffect(() => {
		if (status !== "loading") {
			setIsInitialLoad(false);
		}
	}, [status]);

	// Fetch history when sidebar opens and user is logged in
	useEffect(() => {
		if (isOpen && session?.user) {
			fetchHistory();
		}
	}, [isOpen, session]);

	const fetchHistory = async () => {
		setLoading(true);
		try {
			const response = await fetch("/api/plans");
			if (response.ok) {
				const data = await response.json();
				setHistory(data.history || []);
			}
		} catch (error) {
			console.error("Failed to fetch history:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSelectHistory = (item: FloorPlanHistoryItem) => {
		setSelectedId(item.id);
		onSelectHistory(item);
		if (isMobile) {
			setIsOpen(false);
		}
	};

	const handleDeleteHistory = async (id: string, e: React.MouseEvent) => {
		e.stopPropagation(); // Prevent triggering the select handler
		setItemToDelete(id);
		setDeleteModalOpen(true);
	};

	const confirmDelete = async () => {
		if (!itemToDelete) return;

		try {
			const response = await fetch(`/api/plans?id=${itemToDelete}`, {
				method: "DELETE",
			});

			if (response.ok) {
				// Remove from local state
				setHistory((prev) => prev.filter((item) => item.id !== itemToDelete));
				if (selectedId === itemToDelete) {
					setSelectedId(null);
				}
			} else {
				alert("Failed to delete history");
			}
		} catch (error) {
			console.error("Failed to delete history:", error);
			alert("Failed to delete history");
		} finally {
			setDeleteModalOpen(false);
			setItemToDelete(null);
		}
	};

	const cancelDelete = () => {
		setDeleteModalOpen(false);
		setItemToDelete(null);
	};

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMs / 3600000);
		const diffDays = Math.floor(diffMs / 86400000);

		if (diffMins < 1) return "Just now";
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffHours < 24) return `${diffHours}h ago`;
		if (diffDays < 7) return `${diffDays}d ago`;
		return date.toLocaleDateString();
	};

	return (
		<div className="relative">
			{/* Mobile Overlay Backdrop */}
			{isMobile && isOpen && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={toggleSidebar}
					className="fixed inset-0 top-16 bg-black/60 backdrop-blur-sm z-20"
				/>
			)}

			{/* Sidebar - Desktop: Collapse/Expand | Mobile: Slide in/out */}
			<motion.div
				className={cn(
					"h-[calc(100vh-4rem)] fixed top-16 left-0 flex flex-col",
					isMobile
						? "bg-white dark:bg-background border-r border-foreground/10 dark:border-foreground/10 shadow-xl z-30"
						: "bg-white dark:bg-background/70 bg-gradient-to-b from-purple-500/5 to-cyan-500/5 backdrop-blur-xl border-r border-foreground/10 dark:border-foreground/10 shadow-xl z-30 hidden lg:flex"
				)}
				variants={isMobile ? undefined : sidebarVariants}
				initial={isMobile ? { x: "-100%" } : false}
				animate={
					isMobile
						? isOpen
							? { x: 0 }
							: { x: "-100%" }
						: isOpen
							? "expanded"
							: "collapsed"
				}
				transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
				style={isMobile ? { width: mobileWidth } : undefined}
			>
				{/* Sticky Header */}
				<div className="px-4 py-4 sticky top-0 z-10">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="relative">
								<div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl blur-sm opacity-70"></div>
								<div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white relative">
									<History className="h-5 w-5" />
								</div>
							</div>
							<AnimatePresence mode="wait">
								{(isOpen || isMobile) && (
									<motion.h2
										initial={{ opacity: 0, width: 0 }}
										animate={{ opacity: 1, width: "auto" }}
										exit={{ opacity: 0, width: 0 }}
										transition={{ duration: 0.3 }}
										className="text-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent whitespace-nowrap overflow-hidden"
									>
										History
									</motion.h2>
								)}
							</AnimatePresence>
						</div>
						{isMobile && (
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleSidebar}
								className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-500/20 rounded-full"
							>
								<ChevronLeft className="h-5 w-5" />
							</Button>
						)}
					</div>
				</div>

				{/* Divider */}
				<div className="border-b border-foreground/10 mx-4"></div>

				{/* Scrollable Content */}
				<div className="flex-1 overflow-y-auto px-3 py-4 relative z-10">
					{(isOpen || isMobile) && (
						// Expanded view - show full content
						<div className="px-1">
							{isInitialLoad || status === "loading" ? (
								<div className="space-y-3">
									{[1, 2, 3, 4, 5].map((i) => (
										<div
											key={i}
											className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl p-4 animate-pulse"
										>
											<div className="h-4 bg-foreground/10 rounded w-3/4 mb-2"></div>
											<div className="h-3 bg-foreground/10 rounded w-1/2"></div>
										</div>
									))}
								</div>
							) : !session?.user ? (
								<div className="text-center py-12 px-4">
									<div className="mb-4 opacity-50">
										<History className="h-12 w-12 mx-auto text-foreground/40" />
									</div>
									<p className="text-foreground/60 text-sm mb-2">
										Login to view your history
									</p>
									<p className="text-foreground/40 text-xs">
										Your floor plan designs will be saved here
									</p>
								</div>
							) : loading ? (
								<div className="space-y-3">
									{[1, 2, 3, 4, 5].map((i) => (
										<div
											key={i}
											className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl p-4 animate-pulse"
										>
											<div className="h-4 bg-foreground/10 rounded w-3/4 mb-2"></div>
											<div className="h-3 bg-foreground/10 rounded w-1/2"></div>
										</div>
									))}
								</div>
							) : history.length === 0 ? (
								<div className="text-center py-12 px-4">
									<div className="mb-4 opacity-50">
										<History className="h-12 w-12 mx-auto text-foreground/40" />
									</div>
									<p className="text-foreground/60 text-sm mb-2">
										No history yet
									</p>
									<p className="text-foreground/40 text-xs">
										Create your first floor plan to get started
									</p>
								</div>
							) : (
								<div className="space-y-2">
									{history.map((item) => (
										<motion.div
											key={item.id}
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											whileHover={{ scale: 1.02 }}
											onClick={() => handleSelectHistory(item)}
											className={`group cursor-pointer bg-foreground/5 hover:bg-foreground/10 backdrop-blur-md rounded-xl p-4 border transition-all duration-300 relative ${
												selectedId === item.id
													? "border-purple-500/50 bg-purple-500/10"
													: "border-foreground/10 hover:border-foreground/20"
											}`}
										>
											<div className="flex items-start justify-between mb-2">
												<h3 className="font-semibold text-foreground/90 text-sm line-clamp-1">
													{item.title ||
														`${item.width}m × ${item.length}m Floor Plan`}
												</h3>
												<Clock className="h-3.5 w-3.5 text-foreground/40 flex-shrink-0 ml-2" />
											</div>
											<div className="flex items-center justify-between text-xs text-foreground/60">
												<span>
													{item.bedrooms}BR • {item.bathrooms}BA
													• {item.totalArea.toFixed(0)} m²
												</span>
												<span className="text-foreground/40">
													{formatDate(item.createdAt)}
												</span>
											</div>
											<div className="mt-2 flex items-center justify-between">
												<div className="flex flex-wrap gap-1">
													{item.kitchens > 0 && (
														<span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-500">
															{item.kitchens} Kitchen
														</span>
													)}
													{item.livingRooms > 0 && (
														<span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
															{item.livingRooms} Living
														</span>
													)}
												</div>

												{/* Delete button icon - bottom right, shows on hover */}
												<Button
													variant="ghost"
													size="icon"
													onClick={(e: React.MouseEvent) =>
														handleDeleteHistory(item.id, e)
													}
													className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-600 rounded-lg flex-shrink-0"
												>
													<Trash2 className="h-3 w-3" />
												</Button>
											</div>
										</motion.div>
									))}
								</div>
							)}
						</div>
					)}
				</div>

				{/* Toggle button - Desktop only, fixed at top */}
				{!isMobile && (
					<div className="absolute -right-3 top-14 z-50">
						<Button
							variant="outline"
							size="icon"
							onClick={toggleSidebar}
							className="h-6 w-6 rounded-full border border-border bg-background shadow-md hover:shadow-lg transition-all relative z-50"
						>
							{isOpen ? (
								<ChevronLeft size={12} />
							) : (
								<ChevronRight size={12} />
							)}
						</Button>
					</div>
				)}
			</motion.div>

			{/* Delete Confirmation Modal - ChatGPT Style */}
			<AnimatePresence>
				{deleteModalOpen && (
					<>
						{/* Backdrop */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={cancelDelete}
							className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
						/>

						{/* Modal */}
						<div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
							<motion.div
								initial={{ opacity: 0, scale: 0.95, y: 20 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95, y: 20 }}
								transition={{ duration: 0.2 }}
								className="w-full max-w-md"
							>
								<div className="bg-background/95 backdrop-blur-xl rounded-2xl border border-foreground/10 shadow-2xl overflow-hidden">
									{/* Header */}
									<div className="px-6 pt-6 pb-4">
										<h3 className="text-lg font-semibold text-foreground/90">
											Delete floor plan?
										</h3>
										<p className="text-sm text-foreground/60 mt-2">
											This will permanently delete this floor plan
											from your history. This action cannot be
											undone.
										</p>
									</div>

									{/* Actions */}
									<div className="px-6 pb-6 flex gap-3">
										<Button
											variant="ghost"
											onClick={cancelDelete}
											className="flex-1 h-10 rounded-xl bg-foreground/5 hover:bg-foreground/10 text-foreground/80"
										>
											Cancel
										</Button>
										<Button
											onClick={confirmDelete}
											className="flex-1 h-10 rounded-xl bg-red-500 hover:bg-red-600 text-white"
										>
											Delete
										</Button>
									</div>
								</div>
							</motion.div>
						</div>
					</>
				)}
			</AnimatePresence>
		</div>
	);
}

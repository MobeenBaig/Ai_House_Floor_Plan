"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Button } from "../components/ui/button";
import { Logo } from "../components/Logo";

export default function NotFound() {
	return (
		<div className="min-h-screen bg-background text-foreground overflow-hidden">
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20 dark:opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10 dark:opacity-10"></div>
				<div className="absolute top-1/3 left-1/4 w-1/4 h-1/4 bg-cyan-500 rounded-full filter blur-[120px] opacity-10 dark:opacity-10"></div>
				<div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-fuchsia-500 rounded-full filter blur-[130px] opacity-10 dark:opacity-10"></div>
			</div>


			<motion.main
				className="container max-w-4xl mx-auto px-4 z-10 relative min-h-screen flex items-center justify-center"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
				<div className="flex flex-col items-center justify-center text-center ">
					<motion.div
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: 0.2, duration: 0.5 }}
						className="relative mb-8">
						<div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/80 to-cyan-500/50 blur-xl opacity-70"></div>
						<div className="relative w-32 h-32 rounded-full backdrop-blur-sm flex items-center justify-center">
							<FileQuestion className="h-16 w-16 text-foreground/80" />
						</div>
					</motion.div>

					<motion.h1
						className="text-4xl md:text-6xl font-bold pb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400"
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.3, duration: 0.5 }}>
						Page Not Found
					</motion.h1>

					<motion.p
						className="text-lg text-foreground/70 mb-8 max-w-lg"
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.4, duration: 0.5 }}>
						The page you're looking for doesn't exist or has been moved.
					</motion.p>

					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.5, duration: 0.5 }}>
						<Button
							asChild
							size="lg"
							className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 py-6">
							<Link to="/" className="flex items-center gap-2">
								<ArrowLeft className="h-5 w-5" />
								Back to Home
							</Link>
						</Button>
					</motion.div>
				</div>
			</motion.main>
		</div>
	);
}

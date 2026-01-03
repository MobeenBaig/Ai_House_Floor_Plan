"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound(): JSX.Element {
	const router = useRouter();

	return (
		<div className="min-h-screen flex items-center justify-center bg-background px-4">
			{/* Background elements */}
			<div className="fixed inset-0 z-0">
				<div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500 rounded-full filter blur-[150px] opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500 rounded-full filter blur-[150px] opacity-10"></div>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="relative z-10 text-center max-w-md mx-auto"
			>
				<div className="mb-8">
					<motion.div
						className="text-8xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent mb-4"
						initial={{ scale: 0.5 }}
						animate={{ scale: 1 }}
						transition={{
							duration: 0.5,
							delay: 0.2,
						}}
					>
						404
					</motion.div>
					<h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
					<p className="text-foreground/70">
						The page you&apos;re looking for doesn&apos;t exist or has been
						moved.
					</p>
				</div>

				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Button
						onClick={() => router.back()}
						variant="outline"
						className="border-foreground/20 text-foreground/70 hover:bg-foreground/10 hover:text-foreground rounded-full flex items-center gap-2"
					>
						<ArrowLeft className="h-4 w-4" />
						Go Back
					</Button>
					<Button
						onClick={() => router.push("/")}
						className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full flex items-center gap-2"
					>
						<Home className="h-4 w-4" />
						Home
					</Button>
				</div>
			</motion.div>
		</div>
	);
}

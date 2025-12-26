"use client";

import * as React from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ScrollToTop = () => {
	const pathname = usePathname();

	useEffect(() => {
		// Smooth scroll to top whenever the pathname changes
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [pathname]);

	return null;
};

export default ScrollToTop;

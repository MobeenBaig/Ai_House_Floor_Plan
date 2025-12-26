"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface SidebarContextType {
  historySidebarOpen: boolean;
  designSidebarOpen: boolean;
  toggleHistorySidebar: () => void;
  toggleDesignSidebar: () => void;
  setHistorySidebarOpen: (open: boolean) => void;
  setDesignSidebarOpen: (open: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [historySidebarOpen, setHistorySidebarOpen] = useState(true);
  const [designSidebarOpen, setDesignSidebarOpen] = useState(true);
  const [isSmallDesktop, setIsSmallDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is small desktop (1024-1260px) or mobile (<1024px)
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsSmallDesktop(width >= 1024 && width <= 1260);
      setIsMobile(width < 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleHistorySidebar = () => {
    const newState = !historySidebarOpen;
    setHistorySidebarOpen(newState);
    // On small desktop or mobile, close design sidebar if opening history sidebar
    if ((isSmallDesktop || isMobile) && newState && designSidebarOpen) {
      setDesignSidebarOpen(false);
    }
  };

  const toggleDesignSidebar = () => {
    const newState = !designSidebarOpen;
    setDesignSidebarOpen(newState);
    // On small desktop or mobile, close history sidebar if opening design sidebar
    if ((isSmallDesktop || isMobile) && newState && historySidebarOpen) {
      setHistorySidebarOpen(false);
    }
  };

  return (
    <SidebarContext.Provider
      value={{
        historySidebarOpen,
        designSidebarOpen,
        toggleHistorySidebar,
        toggleDesignSidebar,
        setHistorySidebarOpen,
        setDesignSidebarOpen,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    // Return dummy values if not in provider (for pages that don't use sidebars)
    return {
      historySidebarOpen: false,
      designSidebarOpen: false,
      toggleHistorySidebar: () => {},
      toggleDesignSidebar: () => {},
      setHistorySidebarOpen: () => {},
      setDesignSidebarOpen: () => {},
    };
  }
  return context;
}

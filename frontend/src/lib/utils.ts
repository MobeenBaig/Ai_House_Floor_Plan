import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: any[]): string {
  return twMerge(clsx(inputs));
}

export default cn;

export const MARLA_SIZES = {
  '3marla': { 
    width: 6.10,    // 20 ft in meters
    length: 10.29,  // 33.75 ft in meters
    rooms: { bedrooms: 1, bathrooms: 1, livingRooms: 1, kitchens: 1 } // Area: 62.71 m²
  },
  '5marla': { 
    width: 8.11,     // 7.62 13.72 25 ft in meters
    length: 12.89,  // 45 ft in meters
    rooms: { bedrooms: 1, bathrooms: 1, livingRooms: 1, kitchens: 1 } // Area: 104.51 m²
  },
  '7marla': { 
    width: 9.14,    // 30 ft in meters
    length: 16.00,  // 52.5 ft in meters
    rooms: { bedrooms: 2, bathrooms: 2, livingRooms: 1, kitchens: 1 } // Area: 146.24 m²
  },
  '10marla': { 
    width: 13.60,   // 10.67 35 ft in meters
    length: 15.38,  // 19.60 64.3 ft in meters
    rooms: { bedrooms: 2, bathrooms: 2, livingRooms: 2, kitchens: 1 } // Area: 209.13 m²
  },
  '1kanal': { 
    width: 17.74,    // 15.24 50 ft in meters
    length: 23.57,  // 27.43 90 ft in meters
    rooms: { bedrooms: 3, bathrooms: 3, livingRooms: 2, kitchens: 1 } // Area: 418.09 m²
  },
};

// Area range for user input
export const AREA_RANGE = { min: 30, max: 500 };

// Living room constraints based on area
export const LIVING_ROOM_LIMITS = [
  { minArea: 0, maxArea: 100, min: 1, max: 1 },
  { minArea: 100, maxArea: 200, min: 1, max: 1 },
  { minArea: 200, maxArea: 500, min: 1, max: 2 },
];

// Bedroom constraints based on area
export const BEDROOM_LIMITS = [
  { minArea: 0, maxArea: 100, min: 1, max: 1 },
  { minArea: 100, maxArea: 300, min: 1, max: 2 },
  { minArea: 300, maxArea: 500, min: 3, max: 4 },
];

// Bathroom constraints based on area
export const BATHROOM_LIMITS = [
  { minArea: 0, maxArea: 120, min: 1, max: 1 },
  { minArea: 120, maxArea: 300, min: 1, max: 2 },
  { minArea: 300, maxArea: 500, min: 2, max: 3 },
];

// Kitchen is always 1
export const KITCHEN_LIMITS = { min: 1, max: 1 };

// Function to get living room limits based on area
export function getLivingRoomLimits(area: number): { min: number; max: number } {
  for (const limit of LIVING_ROOM_LIMITS) {
    if (area >= limit.minArea && area < limit.maxArea) {
      return { min: limit.min || 0, max: limit.max };
    }
  }
  return { min: 0, max: 0 };
}

// Function to get bedroom limits based on area
export function getBedroomLimits(area: number): { min: number; max: number } {
  for (const limit of BEDROOM_LIMITS) {
    if (area >= limit.minArea && area < limit.maxArea) {
      return { min: limit.min || 0, max: limit.max };
    }
  }
  return { min: 0, max: 0 };
}

// Function to get bathroom limits based on area
export function getBathroomLimits(area: number): { min: number; max: number } {
  for (const limit of BATHROOM_LIMITS) {
    if (area >= limit.minArea && area < limit.maxArea) {
      return { min: limit.min || 0, max: limit.max };
    }
  }
  return { min: 0, max: 0 };
}

// Function to get kitchen limits (always 1)
export function getKitchenLimits(): { min: number; max: number } {
  return KITCHEN_LIMITS;
}

// Default dimensions for different units
export const DEFAULT_DIMENSIONS = {
  'm²': { width: 7.62, length: 13.72 }, // 5 marla dimensions
};

// Minimum allowed/default dimensions when no marla preset is selected
export const MIN_WIDTH = 6.10; // meters
export const MIN_LENGTH = 10.29; // meters

// Export unit conversion constants for reuse
export const M_TO_FT = 3.28084; // 1 meter = 3.28084 feet

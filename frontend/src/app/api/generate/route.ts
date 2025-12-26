import { NextRequest, NextResponse } from 'next/server';

interface PlanInput {
  width: number;
  length: number;
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  livingRooms: number;
}

interface PlanOutput {
  width: number;
  length: number;
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  livingRooms: number;
  totalArea: number;
  generatedAt: string;
  message: string;
  floorPlanLayout?: any;
  floorPlanImageUrl?: string | null;
  floorPlanImageCloudinaryUrl?: string | null;
}

export async function POST(request: NextRequest) {
  try {
    const body: PlanInput = await request.json();

    console.log('\n' + '='.repeat(50));
    console.log('🏠 RECEIVED COMPLETE FLOOR PLAN GENERATION REQUEST');
    console.log('='.repeat(50));
    console.log(`Width: ${body.width} m`);
    console.log(`Length: ${body.length} m`);
    console.log(`Bedrooms: ${body.bedrooms}`);
    console.log(`Bathrooms: ${body.bathrooms}`);
    console.log(`Kitchens: ${body.kitchens}`);
    console.log(`Living Rooms: ${body.livingRooms}`);
    console.log('='.repeat(50) + '\n');

    // Get backend URL from environment
    const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

    // Call the single backend endpoint that handles everything
    console.log('🔄 Calling backend complete floor plan generation...');
    const response = await fetch(`${FASTAPI_URL}/generate-floor-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Backend complete floor plan generation failed:', errorText);
      throw new Error(`Backend complete floor plan generation failed: ${errorText}`);
    }

    const result: PlanOutput = await response.json();
    console.log('✅ Received complete floor plan from backend');
    console.log(`Total Rooms: ${result.floorPlanLayout?.total_rooms || 0}`);
    console.log(`Rooms Generated: ${result.floorPlanLayout?.rooms?.length || 0}`);
    console.log(`Image URL: ${result.floorPlanImageCloudinaryUrl || 'None'}`);

    // Return the complete response from backend
    console.log('✅ Complete floor plan generation process finished');
    return NextResponse.json(result);

  } catch (error) {
    console.error(`❌ ERROR: ${error}`);
    return NextResponse.json(
      { error: `Failed to generate complete floor plan: ${error}` },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET(request: NextRequest) {
  try {
    // Get the user session
    const session = await getServerSession(authOptions);

    // Get the id from the query params (optional - for getting single plan)
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // If ID is provided, get a single plan
    if (id) {
      if (!session?.user?.id) {
        return NextResponse.json(
          { error: 'Unauthorized - Please login to view plans' },
          { status: 401 }
        );
      }

      const plan = await prisma.floorPlanHistory.findFirst({
        where: {
          id: id,
          userId: session.user.id, // Ensure user can only access their own plans
        },
      });

      if (!plan) {
        return NextResponse.json(
          { error: 'Plan not found or unauthorized' },
          { status: 404 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          plan,
        },
        { status: 200 }
      );
    }

    // If no ID provided, get all user's floor plan history
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized - Please login to view history' },
        { status: 401 }
      );
    }

    // Get user's floor plan history
    const history = await prisma.floorPlanHistory.findMany({
      where: { userId: session.user.id },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(
      {
        success: true,
        history,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching floor plan history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch history from database' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get the user session
    const session = await getServerSession(authOptions);
    
    const body = await request.json();
    const {
      width,
      length,
      bedrooms,
      bathrooms,
      kitchens,
      livingRooms,
      totalArea,
      generatedAt,
      message,
      title,
      imageUrl,
    } = body;

    // Validate required fields
    if (
      width === undefined ||
      length === undefined ||
      bedrooms === undefined ||
      bathrooms === undefined ||
      kitchens === undefined ||
      livingRooms === undefined
    ) {
      return NextResponse.json(
        { error: 'All plan fields are required' },
        { status: 400 }
      );
    }

    // If user is logged in, save to FloorPlanHistory
    if (session?.user?.id) {
      const floorPlanHistory = await prisma.floorPlanHistory.create({
        data: {
          userId: session.user.id,
          title: title || null,
          width,
          length,
          bedrooms,
          bathrooms,
          kitchens,
          livingRooms,
          totalArea,
          generatedAt,
          message: message || '',
          imageUrl: imageUrl || null,
        },
      });

      return NextResponse.json(
        {
          success: true,
          message: 'Floor plan saved to history successfully',
          plan: floorPlanHistory,
        },
        { status: 201 }
      );
    }

    // If user is NOT logged in, save to Plan table (temporary/anonymous)
    const plan = await prisma.plan.create({
      data: {
        userId: null,
        width,
        length,
        bedrooms,
        bathrooms,
        kitchens,
        livingRooms,
        totalArea,
        generatedAt,
        message: message || '',
        imageUrl: imageUrl || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Plan saved successfully (not logged in)',
        plan,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving plan to MongoDB:', error);
    return NextResponse.json(
      { error: 'Failed to save plan to database', details: error },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    // Get the user session
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized - Please login to update plans' },
        { status: 401 }
      );
    }

    // Get the id from the query params
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Plan ID is required' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const {
      width,
      length,
      bedrooms,
      bathrooms,
      kitchens,
      livingRooms,
      totalArea,
      message,
      title,
      imageUrl,
    } = body;

    // Validate required fields
    if (
      width === undefined ||
      length === undefined ||
      bedrooms === undefined ||
      bathrooms === undefined ||
      kitchens === undefined ||
      livingRooms === undefined
    ) {
      return NextResponse.json(
        { error: 'All plan fields are required' },
        { status: 400 }
      );
    }

    // Update the floor plan history item (only if it belongs to the user)
    const updatedPlan = await prisma.floorPlanHistory.updateMany({
      where: {
        id: id,
        userId: session.user.id, // Ensure user can only update their own plans
      },
      data: {
        title: title || null,
        width,
        length,
        bedrooms,
        bathrooms,
        kitchens,
        livingRooms,
        totalArea,
        message: message || '',
        imageUrl: imageUrl || null,
      },
    });

    if (updatedPlan.count === 0) {
      return NextResponse.json(
        { error: 'Plan not found or unauthorized' },
        { status: 404 }
      );
    }

    // Fetch the updated plan to return it
    const plan = await prisma.floorPlanHistory.findUnique({
      where: { id: id },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Plan updated successfully',
        plan,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating floor plan:', error);
    return NextResponse.json(
      { error: 'Failed to update plan', details: error },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Get the user session
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized - Please login to delete plans' },
        { status: 401 }
      );
    }

    // Get the id from the query params
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Plan ID is required for deletion' },
        { status: 400 }
      );
    }

    // Check if the plan exists and belongs to the user
    const existingPlan = await prisma.floorPlanHistory.findFirst({
      where: {
        id: id,
        userId: session.user.id,
      },
    });

    if (!existingPlan) {
      return NextResponse.json(
        { error: 'Plan not found or unauthorized' },
        { status: 404 }
      );
    }

    // Delete the plan
    await prisma.floorPlanHistory.delete({
      where: { id: id },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Plan deleted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting floor plan:', error);
    return NextResponse.json(
      { error: 'Failed to delete plan from database' },
      { status: 500 }
    );
  }
}

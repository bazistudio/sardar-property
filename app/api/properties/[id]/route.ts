// app/api/properties/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Property from '@/models/Property';
import { getTokenFromHeaders, verifyToken } from '@/lib/jwt';

interface Params {
  params: { id: string };
}

// GET single property
export async function GET(request: NextRequest, { params }: Params) {
  try {
    await dbConnect();
    
    const property = await Property.findById(params.id)
      .populate('owner', 'name email phone avatar')
      .populate('agent', 'name email phone avatar');
    
    if (!property) {
      return NextResponse.json(
        { success: false, message: 'Property not found' },
        { status: 404 }
      );
    }
    
    // Increment view count
    await Property.findByIdAndUpdate(params.id, { $inc: { views: 1 } });
    
    return NextResponse.json({
      success: true,
      data: property,
    });

  } catch (error: any) {
    console.error('Get property error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to fetch property' },
      { status: 500 }
    );
  }
}

// PUT update property (protected)
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    await dbConnect();
    
    // Check authentication
    const token = getTokenFromHeaders(request.headers);
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }
    
    const payload = verifyToken(token);
    
    // Check if property exists and user owns it or is admin
    const property = await Property.findById(params.id);
    if (!property) {
      return NextResponse.json(
        { success: false, message: 'Property not found' },
        { status: 404 }
      );
    }
    
    if (property.owner.toString() !== payload.userId && payload.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized to update this property' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Update property
    const updatedProperty = await Property.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    
    return NextResponse.json({
      success: true,
      message: 'Property updated successfully',
      data: updatedProperty,
    });

  } catch (error: any) {
    console.error('Update property error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to update property' },
      { status: 500 }
    );
  }
}

// DELETE property (protected)
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    await dbConnect();
    
    // Check authentication
    const token = getTokenFromHeaders(request.headers);
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }
    
    const payload = verifyToken(token);
    
    // Check if property exists and user owns it or is admin
    const property = await Property.findById(params.id);
    if (!property) {
      return NextResponse.json(
        { success: false, message: 'Property not found' },
        { status: 404 }
      );
    }
    
    if (property.owner.toString() !== payload.userId && payload.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized to delete this property' },
        { status: 403 }
      );
    }
    
    await Property.findByIdAndDelete(params.id);
    
    return NextResponse.json({
      success: true,
      message: 'Property deleted successfully',
    });

  } catch (error: any) {
    console.error('Delete property error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to delete property' },
      { status: 500 }
    );
  }
}
// app/api/properties/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Property from '@/models/Property';
import { getTokenFromHeaders, verifyToken } from '@/lib/jwt';

// GET all properties with filters
export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    
    // Build query
    const query: any = {};
    
    // Search by text
    const search = searchParams.get('search');
    if (search) {
      query.$text = { $search: search };
    }
    
    // Filter by type
    const type = searchParams.get('type');
    if (type) {
      query.type = type;
    }
    
    // Filter by category
    const category = searchParams.get('category');
    if (category) {
      query.category = category;
    }
    
    // Filter by city
    const city = searchParams.get('city');
    if (city) {
      query['location.city'] = city;
    }
    
    // Filter by price range
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }
    
    // Filter by bedrooms
    const bedrooms = searchParams.get('bedrooms');
    if (bedrooms) {
      query['details.bedrooms'] = parseInt(bedrooms);
    }
    
    // Pagination
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const skip = (page - 1) * limit;
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const sort: any = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    
    // Get total count for pagination
    const total = await Property.countDocuments(query);
    
    // Get properties
    const properties = await Property.find(query)
      .populate('owner', 'name email phone avatar')
      .populate('agent', 'name email phone avatar')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();
    
    return NextResponse.json({
      success: true,
      data: properties,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });

  } catch (error: any) {
    console.error('Get properties error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to fetch properties' },
      { status: 500 }
    );
  }
}

// POST create new property (protected)
export async function POST(request: NextRequest) {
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
    
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['title', 'description', 'price', 'type', 'category', 'location'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, message: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Create property
    const property = await Property.create({
      ...body,
      owner: payload.userId,
      views: 0,
      featured: false,
    });
    
    return NextResponse.json({
      success: true,
      message: 'Property created successfully',
      data: property,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create property error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to create property' },
      { status: 500 }
    );
  }
}
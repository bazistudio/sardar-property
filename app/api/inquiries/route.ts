// app/api/inquiries/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Inquiry from '@/models/Inquiry';
import Property from '@/models/Property';
import { getTokenFromHeaders, verifyToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const body = await request.json();
    const { property, name, email, phone, message } = body;

    // Validation
    if (!property || !name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if property exists
    const propertyExists = await Property.findById(property);
    if (!propertyExists) {
      return NextResponse.json(
        { success: false, message: 'Property not found' },
        { status: 404 }
      );
    }

    // Get user ID from token if available
    let userId = null;
    try {
      const token = getTokenFromHeaders(request.headers);
      if (token) {
        const payload = verifyToken(token);
        userId = payload.userId;
      }
    } catch {
      // Token not required for inquiries
    }

    // Create inquiry
    const inquiry = await Inquiry.create({
      property,
      user: userId,
      name,
      email,
      phone,
      message,
      status: 'pending',
      source: 'website',
    });

    return NextResponse.json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: inquiry,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create inquiry error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to submit inquiry' },
      { status: 500 }
    );
  }
}
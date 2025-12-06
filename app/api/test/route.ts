// app/api/test/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Test database connection
    const { default: dbConnect } = await import('@/lib/dbConnect');
    await dbConnect();
    
    // Test models
    const { default: User } = await import('@/models/User');
    const { default: Property } = await import('@/models/Property');
    
    // Count documents
    const userCount = await User.countDocuments();
    const propertyCount = await Property.countDocuments();
    
    return NextResponse.json({ 
      success: true, 
      message: '✅ API is working!',
      database: 'Connected successfully',
      counts: {
        users: userCount,
        properties: propertyCount
      },
      endpoints: {
        auth: {
          login: '/api/auth/login',
          register: '/api/auth/register'
        },
        properties: '/api/properties',
        test: '/api/test'
      },
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV
    });
    
  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      message: '❌ API Error',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      troubleshooting: [
        '1. Check .env.local has MONGODB_URI',
        '2. Check MongoDB Atlas connection',
        '3. Check models exist in /models/',
        '4. Check lib/dbConnect.ts exists'
      ],
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

// Also accept POST for testing
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    return NextResponse.json({
      success: true,
      message: 'POST request received',
      receivedData: body,
      method: 'POST',
      timestamp: new Date().toISOString()
    });
    
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: 'POST request failed',
      error: error.message
    }, { status: 400 });
  }
}
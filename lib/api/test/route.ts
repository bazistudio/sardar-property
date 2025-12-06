// app/api/test/route.ts
import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/dbConnect';

export async function GET() {
  try {
    await dbConnect();
    return NextResponse.json({ 
      success: true, 
      message: 'Database connected successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error: unknown) {
    let message = 'An unknown error occurred';
    if (error instanceof Error) {
      message = error.message;
    }
    return NextResponse.json({ 
      success: false, 
      message,
      error: 'Database connection failed'
    }, { status: 500 });
  }
}
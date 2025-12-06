// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getTokenFromHeaders, verifyToken } from '@/lib/jwt';
import { uploadImage, uploadMultipleImages } from '@/lib/cloudinary';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const token = getTokenFromHeaders(request.headers);
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }
    
    verifyToken(token); // Verify token (will throw if invalid)
    
    const formData = await request.formData();
    const files = formData.getAll('images') as File[];
    
    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No images provided' },
        { status: 400 }
      );
    }
    
    // Convert files to buffers
    const fileBuffers: Buffer[] = [];
    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      fileBuffers.push(buffer);
    }
    
    // Upload to Cloudinary
    let uploadedImages;
    if (fileBuffers.length === 1) {
      const result = await uploadImage(fileBuffers[0]);
      uploadedImages = [result];
    } else {
      uploadedImages = await uploadMultipleImages(fileBuffers);
    }
    
    return NextResponse.json({
      success: true,
      message: 'Images uploaded successfully',
      data: uploadedImages,
    });

  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Upload failed' },
      { status: 500 }
    );
  }
}
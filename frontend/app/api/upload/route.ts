import { NextRequest, NextResponse } from 'next/server';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '');

// Configure Neon S3 client if credentials exist
const s3Endpoint = process.env.AWS_ENDPOINT_URL_S3;
const s3Region = process.env.AWS_REGION || 'us-east-2';
const s3AccessKey = process.env.AWS_ACCESS_KEY_ID;
const s3SecretKey = process.env.AWS_SECRET_ACCESS_KEY;
const bucketName = process.env.NEON_STORAGE_BUCKET || 'assets';

const hasNeonStorage = Boolean(s3Endpoint && s3AccessKey && s3SecretKey);

const s3 = hasNeonStorage
  ? new S3Client({
      endpoint: s3Endpoint,
      region: s3Region,
      forcePathStyle: true,
      credentials: {
        accessKeyId: s3AccessKey!,
        secretAccessKey: s3SecretKey!,
      },
    })
  : null;

async function verifyAdminAuth(req: NextRequest): Promise<boolean> {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }

  try {
    const profileRes = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'GET',
      headers: { Authorization: authHeader },
      cache: 'no-store',
    });
    if (!profileRes.ok) return false;
    const user = await profileRes.json();
    return user?.role === 'SUPER_ADMIN' || user?.role === 'MANAGER';
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const isAuthorized = await verifyAdminAuth(req);
    if (!isAuthorized) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin authentication required to upload media.' },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'Uploaded file must be an image (PNG, JPG, WEBP, etc.)' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size must be under 10MB' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    let buffer = Buffer.from(bytes);
    let outputExt = (path.extname(file.name) || '.jpg').toLowerCase();
    let outputMime = file.type;

    // Auto-resize and convert uploaded images to lightweight WebP via sharp when available
    try {
      const sharpMod = await import('sharp');
      const sharpFn = sharpMod.default || (sharpMod as any);
      if (typeof sharpFn === 'function') {
        const optimized = await sharpFn(buffer)
          .rotate()
          .resize({ width: 1000, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();
        if (optimized && optimized.length > 0) {
          buffer = Buffer.from(optimized);
          outputExt = '.webp';
          outputMime = 'image/webp';
        }
      }
    } catch (optErr) {
      console.warn('Sharp image optimization skipped, uploading original buffer:', optErr);
    }

    const originalExt = path.extname(file.name) || '.jpg';
    const cleanBase = path
      .basename(file.name, originalExt)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const fileName = `${cleanBase || 'upload'}-${Date.now()}${outputExt}`;

    let publicUrl = '';

    if (s3) {
      const objectKey = `uploads/${fileName}`;
      await s3.send(
        new PutObjectCommand({
          Bucket: bucketName,
          Key: objectKey,
          Body: buffer,
          ContentType: outputMime,
          CacheControl: 'public, max-age=31536000, immutable',
        })
      );
      publicUrl = `${s3Endpoint!.replace(/\/$/, '')}/${bucketName}/${objectKey}`;
    } else {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);
      publicUrl = `/uploads/${fileName}`;
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName,
      storage: s3 ? 'neon-object-storage' : 'local',
      size: buffer.length,
      mimeType: outputMime,
    });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: error.message || 'File upload failed' },
      { status: 500 }
    );
  }
}

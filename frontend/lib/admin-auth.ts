import { NextRequest } from 'next/server';

const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '');

export async function verifyAdminAuth(req: NextRequest): Promise<boolean> {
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

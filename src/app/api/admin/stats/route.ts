import { NextResponse } from 'next/server';
import { getFullAdminData } from '@/lib/db';
import { getCurrentSession } from '@/lib/auth';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const data = await getFullAdminData();
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error('Error fetching admin data:', error);
    return NextResponse.json({ success: false, error: 'Erro ao obter dados.' }, { status: 500 });
  }
}

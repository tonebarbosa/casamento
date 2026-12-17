import { NextResponse } from 'next/server';
import { createGiftContribution, GiftContributionInput } from '@/lib/db';
import { getCurrentSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Acesso não autorizado. Por favor introduza o código do convite.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { giverName, giverEmail, message, experienceId, experienceTitle, amount } = body;

    if (!giverName || !giverEmail || !experienceTitle || !amount) {
      return NextResponse.json(
        { success: false, error: 'Por favor preencha o seu nome, email e selecione a experiência pretendida.' },
        { status: 400 }
      );
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return NextResponse.json(
        { success: false, error: 'O valor do presente é inválido.' },
        { status: 400 }
      );
    }

    const giftData: GiftContributionInput = {
      giverName: giverName.trim(),
      giverEmail: giverEmail.trim(),
      message: message?.trim(),
      experienceId: experienceId || 'custom',
      experienceTitle: experienceTitle.trim(),
      amount: numAmount,
    };

    const id = await createGiftContribution(giftData);

    return NextResponse.json({
      success: true,
      giftId: id,
      message: 'Oferta registada com sucesso! Muito obrigado pelo vosso carinho e generosidade.',
    });
  } catch (error) {
    console.error('Gift contribution error:', error);
    return NextResponse.json(
      { success: false, error: 'Ocorreu um erro ao registar a sua oferta. Por favor tente novamente.' },
      { status: 500 }
    );
  }
}

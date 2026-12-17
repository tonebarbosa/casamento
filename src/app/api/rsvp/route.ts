import { NextResponse } from 'next/server';
import { createRsvp, RsvpInput } from '@/lib/db';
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
    const { guestCount, notes, guests } = body;

    const count = parseInt(guestCount, 10);
    if (isNaN(count) || count < 1 || count > 10) {
      return NextResponse.json(
        { success: false, error: 'O número de convidados deve ser entre 1 e 10.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(guests) || guests.length !== count) {
      return NextResponse.json(
        { success: false, error: 'Por favor preencha os dados de todos os convidados selecionados.' },
        { status: 400 }
      );
    }

    for (let i = 0; i < guests.length; i++) {
      if (!guests[i].name || guests[i].name.trim() === '') {
        return NextResponse.json(
          { success: false, error: `Por favor indique o nome do convidado nº ${i + 1}.` },
          { status: 400 }
        );
      }
    }

    const rsvpData: RsvpInput = {
      guestCount: count,
      notes: notes?.trim(),
      guests: guests.map((g, idx) => ({
        guestNumber: idx + 1,
        name: g.name.trim(),
        isVegan: Boolean(g.isVegan),
        isVegetarian: Boolean(g.isVegetarian),
      })),
    };

    const id = await createRsvp(rsvpData);

    return NextResponse.json({
      success: true,
      rsvpId: id,
      message: 'Presença confirmada com sucesso! Muito obrigado!',
    });
  } catch (error) {
    console.error('RSVP submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Ocorreu um erro ao registar a sua confirmação. Por favor tente novamente.' },
      { status: 500 }
    );
  }
}

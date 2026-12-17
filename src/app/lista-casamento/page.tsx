'use client';

import React from 'react';
import { PageHeader} from '@/components/MotionPrimitives';

export default function ListaCasamentoPage() {

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
      <PageHeader
        eyebrow="Lua de Mel & Mimos"
        title="Lista de Casamento"
        description="A vossa presença é, sem dúvida, o melhor presente que poderíamos receber. Caso pretendam contribuir e ajudar-nos na Lua de Mel, em breve teremos mais informações para vos dar!"
      />

    </div>
  );
}

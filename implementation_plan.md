# Plano de Implementação: Website de Casamento Inês & António

Website de casamento *high-end*, reativo e mobile-friendly, desenvolvido com **Next.js 14/15 (React + TypeScript)**, base de dados SQL (PostgreSQL em Docker + suporte SQLite) e uma experiência estética requintada com tipografia elegante e detalhes em tons dourados e champanhe.

---

## User Review Required

> [!IMPORTANT]
> **Autenticação e Senhas em Base de Dados (SQL)**
> - **Senha Geral:** `inesantonio2027` dá acesso às páginas públicas: Início, Localização, RSVP, Lista de Casamento e Contactos.
> - **Senha Especial:** `antonioeines123` dá acesso completo + separador exclusivo **"Alojamento"**.
> - A sessão será armazenada num cookie encriptado (`wedding_session`) com **TTL de 15 dias**, conforme solicitado.
> - As senhas serão armazenadas em formato seguro na tabela SQL `AuthCredential`.

> [!TIP]
> **Base de Dados & Docker**
> - Forneceremos um `docker-compose.yml` pronto a correr com PostgreSQL.
> - Configuraremos o **Prisma ORM** para suportar a base de dados em Docker e um fallback imediato caso o Docker Desktop não esteja aberto no momento do primeiro teste.

---

## Perguntas Abertas e Decisões de Design

1. **Estilo CSS (Vanilla CSS / CSS Modules vs Tailwind CSS):**
   - O pedido mencionou a possibilidade de usar animações estilo *Skiper UI* (que frequentemente utiliza Tailwind).
   - **Opção A (Recomendada):** Criar uma identidade visual personalizada com **CSS Modules / Vanilla CSS**, com design system luxuoso (variáveis de cores champanhe/dourado/marfim, tipografia Cormorant Garamond & Montserrat, micro-animações fluidas e suporte responsivo total).
   - **Opção B:** Usar **Tailwind CSS v3** com componentes adaptados de Skiper UI / Framer Motion.
   *(Por defeito no plano, avançamos com a Opção A garantindo estética premium e flexibilidade total).*

2. **Cálculo da Previsão de Alojamento:**
   - Para "60€ por cada 2 pessoas":
     - 1 pessoa: 30€ (ou 60€ quarto individual)?
     - 2 pessoas: 60€
     - 3 pessoas: 90€ (ou 120€ para 2 quartos)?
     - *Fórmula padrão proposta:* `Math.ceil(número_de_hóspedes / 2) * 60€` com nota explicativa de custo por quarto duplo (30€/pessoa base), permitindo ao utilizador ver claramente a previsão com o aviso de confirmação posterior.

---

## Arquitetura e Páginas da Aplicação

A aplicação será estruturada em rotas independentes (*multi-page*):

```
wedding-website/
├── docker-compose.yml         # Container PostgreSQL para SQL
├── prisma/
│   ├── schema.prisma          # Modelos SQL (Credenciais, RSVP, Convidados, Alojamento, Presentes)
│   └── seed.ts                # Inicialização das senhas e experiências de lua de mel
├── src/
│   ├── middleware.ts          # Proteção de rotas com cookie encriptado (TTL 15 dias)
│   ├── app/
│   │   ├── layout.tsx         # Layout global com fontes serif luxuosas, navegação e footer
│   │   ├── page.tsx           # 1. Página Inicial (Landing Page)
│   │   ├── localizacao/
│   │   │   └── page.tsx       # 2. Página de Localização (Mosteiro & Quinta com mapas)
│   │   ├── rsvp/
│   │   │   └── page.tsx       # 3. Página de RSVP (Seleção 1-10 convidados, vegan/veg, contactos)
│   │   ├── lista-casamento/
│   │   │   └── page.tsx       # 4. Lista de Casamento (IBAN + Shop-style experiências)
│   │   ├── contactos/
│   │   │   └── page.tsx       # 5. Contactos dos noivos e mensagem
│   │   ├── alojamento/
│   │   │   └── page.tsx       # 6. Separador Alojamento (Acesso restrito a 'antonioeines123')
│   │   ├── login/
│   │   │   └── page.tsx       # Ecrã de Boas-Vindas & Desbloqueio por Código de Convite
│   │   └── api/
│   │       ├── auth/          # Verificação de senhas e emissão de cookie encriptado
│   │       ├── rsvp/          # Submissão de confirmação de presença e convidados
│   │       ├── gifts/         # Registo de ofertas de experiências
│   │       └── alojamento/    # Submissão de pedidos de alojamento
│   ├── components/            # Componentes reutilizáveis (Navbar, Countdown, MapCard, Modal, Toast)
│   └── lib/                   # Configuração de base de dados (Prisma) e encriptação de cookies
```

---

## Detalhe de Cada Página

### 1. Início (Landing Page - `/`)
- **Hero Luxuoso:** Imagem de fundo com overlay acetinado, monograma "I & A", data do casamento e mensagem de boas-vindas calorosa em português europeu.
- **Contagem Decrescente:** Componente reativo mostrando Dias, Horas, Minutos e Segundos até ao grande dia.
- **Destaques:** Acesso rápido aos eventos principais (Cerimónia e Copo de Água), botão direto para confirmação de presença (RSVP) e música ambiente opcional.

### 2. Localização (`/localizacao`)
- **Secção Cerimónia:**
  - *Local:* **Igreja Antiga da Senhora da Hora** (R. do Mosteiro, 4465-703 Leça do Balio).
  - Horário, informações sobre o monumento, mapa interativo incorporado e botões diretos "Abrir no Google Maps" e "Abrir no Waze".
- **Secção Copo de Água:**
  - *Local:* **Quinta O Campo** (R. do Viso 273, Freamunde).
  - Informações de receção, estacionamento, mapa interativo e botões de navegação GPS.
- **Informações Úteis:** Recomendações de traje (*Dress Code*), tempo estimado de viagem entre locais e sugestões de transporte.

### 3. RSVP (`/rsvp`)
- **Passo 1:** Seleção do número de convidados ($n$ entre 1 e 10) através de um seletor interativo.
- **Passo 2:** Geração dinâmica de $n$ blocos de preenchimento individuais:
  - Nome completo do convidado.
  - Caixa de seleção: **Vegan**.
  - Caixa de seleção: **Vegetariano**.
- **Passo 3:** Dados do responsável pela reserva:
  - Nome do responsável, **Email** e **Número de Telemóvel**.
  - Campo de observações (alergias, intolerâncias, cadeirinha de bebé, etc.).
- **Feedback:** Animação de sucesso e gravação instantânea na base de dados SQL.

### 4. Lista de Casamento (`/lista-casamento`)
- **Apresentação:** Mensagem emotiva dos noivos a agradecer a presença como o maior presente.
- **Cartão de IBAN Oficial:** IBAN com formatação legível, nome dos titulares e botão com 1 clique para "Copiar IBAN" com notificação visual.
- **Montra de Experiências de Lua de Mel ("Shop-Style"):**
  - Grelha de cartões com fotografias requintadas e preços:
    - *Mergulho e Snorkeling* — 100€
    - *Jantar Romântico à Beira-Mar* — 80€
    - *Passeio de Catamarã ao Pôr do Sol* — 120€
    - *Massagem de Relaxamento a Dois* — 90€
    - *Noite num Bungalow sobre a Água* — 160€
    - *Contribuição Livre* — Valor à escolha
  - Ao clicar em "Oferecer Experiência", abre um modal interativo que recolhe o nome do convidado, email e mensagem com votos de felicidade, gerando a referência bancária para a transferência.

### 5. Contactos (`/contactos`)
- Contactos diretos da Inês e do António (Telefone, Email, botão de WhatsApp direto).
- Contactos dos Padrinhos / Damas de Honor (com texto padrão editável).
- Formulário de mensagem direta para esclarecimento de dúvidas.

### 6. Alojamento (`/alojamento` - Exclusivo com senha `antonioeines123`)
- Acesso condicional: visível apenas no menu para utilizadores autenticados com o código especial.
- Explicação clara aos convidados selecionados.
- **Simulador e Formulário Reativo:**
  - Número de pessoas que vão pernoitar.
  - Cálculo automático: **60€ por cada 2 pessoas** (ex: 2 pessoas = 60€, 4 pessoas = 120€).
  - Aviso explícito: *"Este valor corresponde a uma estimativa indicativa. O valor final e a disponibilidade exata serão confirmados diretamente pelos noivos."*
  - Campos: Email e Telemóvel do responsável pela reserva.
  - Gravação do pedido na tabela SQL `AccommodationBooking`.

---

## Modelo de Dados (SQL / Prisma)

```prisma
model AuthCredential {
  id        String   @id @default(uuid())
  codeHash  String   @unique
  role      String   // "STANDARD" ou "VIP_ALOJAMENTO"
  label     String
  createdAt DateTime @default(now())
}

model RsvpSubmission {
  id               String   @id @default(uuid())
  responsibleName  String
  responsibleEmail String
  responsiblePhone String
  guestCount       Int
  notes            String?
  guests           Guest[]
  createdAt        DateTime @default(now())
}

model Guest {
  id               String         @id @default(uuid())
  rsvpId           String
  rsvp             RsvpSubmission @relation(fields: [rsvpId], references: [id], onDelete: Cascade)
  name             String
  isVegan          Boolean        @default(false)
  isVegetarian     Boolean        @default(false)
}

model GiftContribution {
  id               String   @id @default(uuid())
  giverName        String
  giverEmail       String
  message          String?
  experienceTitle  String
  amount           Float
  createdAt        DateTime @default(now())
}

model AccommodationBooking {
  id               String   @id @default(uuid())
  responsibleEmail String
  responsiblePhone String
  guestCount       Int
  estimatedPrice   Float
  notes            String?
  createdAt        DateTime @default(now())
}
```

---

## Plano de Verificação

### Testes Automatizados
- Validação de compilação Next.js: `npm run build`
- Verificação de tipos TypeScript: `npx tsc --noEmit`
- Testes de endpoints de API (login com as 2 senhas, submissão de RSVP com $n$ convidados, cálculo de alojamento).

### Verificação Manual
- **Fluxo de Autenticação:**
  1. Testar acesso sem senha -> redirecionamento/bloqueio no ecrã de boas-vindas.
  2. Introduzir `inesantonio2027` -> acesso desbloqueado por 15 dias (sem aba Alojamento).
  3. Introduzir `antonioeines123` -> acesso desbloqueado com aba **Alojamento** ativa.
- **Fluxo RSVP:**
  - Selecionar 3 convidados -> verificar que aparecem 3 caixas de nome com opções Vegan e Vegetariano e 1 conjunto de email/telefone. Submeter e verificar persistência.
- **Fluxo Lista de Casamento:**
  - Testar cópia de IBAN com 1 clique.
  - Selecionar experiência "Snorkeling" (100€) e registar oferta.
- **Fluxo Alojamento:**
  - Simular com 2 e com 4 hóspedes, confirmar o cálculo de 60€/2 pessoas e o texto de previsão.
- **Responsividade:**
  - Testar em resoluções mobile (iPhone / Android) e desktop.

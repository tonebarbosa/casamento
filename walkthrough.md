# Walkthrough: Website de Casamento Inês & António

O website de casamento da Inês e do António foi totalmente implementado com uma estética luxuosa, moderna e reativa, utilizando **Next.js 14/15 (React + TypeScript)**, base de dados **SQL** com suporte para PostgreSQL em Docker (e SQLite para desenvolvimento imediato), e autenticação encriptada por cookie com **TTL de 15 dias**.

---

## 💍 Páginas e Funcionalidades Implementadas

### 1. Ecrã de Boas-Vindas & Controlo de Acesso (`/login`)
- Estética inspirada em convites de alta-costura com selo dourado, tipografia *Cormorant Garamond* e fundo romântico com transparência.
- **Validação de Palavras-Passe via SQL:**
  - `inesantonio2027`: Desbloqueia o acesso padrão a todas as páginas do casamento (Início, Localização, RSVP, Lista de Casamento, Contactos).
  - `I want to create a website for my wedding. the site is suppoed to have an high-end look to it. It should be running a frontend engine, you can choose between angular, react, js and it should be reactive.
Requirements:
- The site code can be everything on english, of course, but all the text has to be on Portuguese from Portugal
- The site has to have several pages (not everything on the same page):
-- home (landing page) 
-- "Localização", where will be shown the location of the wedding (cerimony) - (Mosteior de Leça do Balio - R. do Mosteiro, 4465-703 Leça do Balio) and the "Copo de Água" - " Quinta O Campo - R. do Viso 273, Freamunde) with map
-- RSVP, so that the guests can answer the invite, first selecting the number of guest that the form will be answering (where they can select between 1 and 10, where that number is n), then popping up "n" parts to fullfill each name and 2 ticking boxes: "vegan", "vegetariano" and just once (for the reservation responsible), request for an email and a phone number
-- Lista de casamento, where we will write our wedding list regarding gifts, where an IBAN will be shown and we want to do a "shop-style", where we will add experiences on our honeymoon, like "Snorkeling" that costs 100€, and people can select that and "offer" that
-- Contacts "Contactos", where our contacts will be filled


Any information/text that you dont know what to write, put default text and later I replace it
The access to the website will be limited, where the users have to add a password "inesantonio2027" (that will be stored on db) and only after entering the correct password will be able to see the site. The authentication can be via cookie or something (encrypted would be nice) that has a TTL of 15 days. Also, will exist a parallel password "antonioeines123" that users with it will have access to another tab called "Alojamento", where they will have access to a form to answer how many will sleep and will appear a preview of the price of the stay (it should appear that is only a prediction and that we will update them on the final price, but should calculate 60€ per 2 people, so make the calculations accordingly). Should ask for the email and the number of the responsible of the reservation.
All guest information and password to access the site should be stored on sql 

Can use skiper-ui to some animations, etc. We have some photos to add as background, overlay, etc, but for now use stock image. Lets plan and then we analyse This will be deployed afterwards, but for now for the database it can be docker container or something you might find useful and easy to setup. The website must be an web app that is mobile friendly. Create a folder called wedding-website and work inside it, placing all artifacts there	`: Desbloqueia o acesso VIP com o separador exclusivo **Alojamento**.
- **Sessão Encriptada:** Cookie `wedding_session` assinado criptograficamente com **TTL de 15 dias** (1.296.000 segundos), `HttpOnly` e `SameSite=lax`.
- Suporte a elevação de sessão (`?upgrade=alojamento`) para convidados que introduzam a senha de estadia mais tarde.

### 2. Página Inicial (`/`)
- **Hero Luxuoso:** Imagem editorial de noivos com sobreposições suaves de gradiente dourado e champanhe.
- **Contagem Decrescente Reativa:** Dias, horas, minutos e segundos atualizados em tempo real até 10 de Julho de 2027.
- **Música Ambiente:** Leitor áudio integrado na barra de navegação com melodia romântica acústica via Web Audio API.
- **Resumo do Programa:** Cartões com horários da Cerimónia Religiosa (12:30) e Copo de Água (15:00).
- **Atalhos Rápidos:** Botões dourados para confirmação de presença (RSVP) e localização.

### 3. Localização & Mapas (`/localizacao`)
- **Cerimónia:**
  - *Igreja Antiga da Senhora da Hora* (R. do Mosteiro, 4465-703 Leça do Balio).
  - Mapa interativo incorporado, horário (12:30) e dicas de estacionamento.
  - Botões com 1 clique para navegação direta: **"Abrir Google Maps"** e **"Abrir no Waze"**.
- **Copo de Água & Festa:**
  - *Quinta O Campo* (R. do Viso 273, Freamunde).
  - Mapa interativo incorporado, receção (15:00) e parque privativo.
  - Botões de navegação direta para Google Maps e Waze.
- **Recomendações:** Informações de percurso (via A42), *Dress Code* e transportes (Uber/Bolt).

### 4. Confirmação de Presença Reativa (`/rsvp`)
- **Seletor de Convidados ($n \in [1, 10]$):** Gera dinamicamente $n$ secções de preenchimento.
- **Campos Individuais por Convidado:**
  - Nome completo.
  - Caixas de seleção: **Vegan** e **Vegetariano**.
- **Dados do Responsável (solicitados apenas uma vez):**
  - Nome do responsável, **Email** e **Número de Telemóvel**.
  - Campo de observações (alergias a frutos secos, glúten, cadeirinha de bebé).
- **Feedback Celebratório:** Animação de confetes dourados (*canvas-confetti*) e resumo dos convidados registados.
- **Persistência SQL:** Gravado nas tabelas `rsvp_submissions` e `rsvp_guests`.

### 5. Lista de Casamento & Lua de Mel (`/lista-casamento`)
- **Cartão de IBAN Oficial:** Formatação espaçada com banco Millennium BCP, titulares e botão **"Copiar IBAN"** com notificação imediata.
- **Catálogo "Shop-Style" de Experiências de Lua de Mel:**
  - *Mergulho & Snorkeling nos Recifes* — 100€
  - *Jantar Romântico à Beira-Mar* — 80€
  - *Cruzeiro Privado de Catamarã* — 120€
  - *Noite em Bungalow sobre a Água* — 180€
  - *Dia de Spa & Massagem a Dois* — 90€
  - *Passeio de Scooter & Rota Gastronómica* — 60€
  - *Opção de Contribuição de Valor Livre*
- **Modal Interativo:** Recolhe o nome, email e mensagem de votos do convidado, gera a referência para a transferência e regista a oferta na tabela SQL `gift_contributions`.

### 6. Contactos (`/contactos`)
- Cartões de contacto direto da **Inês** e do **António** com ligação direta para **WhatsApp**.
- Contactos dos Padrinhos para emergências e apoio no dia do casamento.
- Formulário de envio de mensagens e secção de Perguntas Frequentes (FAQ).

### 7. Alojamento Exclusivo (`/alojamento`)
- **Acesso Condicional:** Disponível apenas para quem introduziu a senha `antonioeines123`. Se um convidado normal aceder à página, é convidado a introduzir a senha especial.
- **Simulador Reativo:**
  - Seletor de número de pessoas a pernoitar.
  - Cálculo automático com base em **60€ por cada 2 pessoas** (ex: 2 pessoas = 60€, 4 pessoas = 120€).
  - Aviso explícito aos convidados: *"Este valor é apenas uma previsão indicativa. A confirmação definitiva e o preço final serão transmitidos diretamente pelos noivos."*
  - Campos: Email e Telemóvel do responsável, com notas especiais (ex: berço, tipo de cama).
  - Gravação na tabela SQL `accommodation_bookings`.

### 8. Painel de Gestão dos Noivos (`/admin`)
- Indicadores em tempo real de convidados confirmados, totais por regime alimentar (Vegans / Vegetarianos), total angariado na lista de presentes e pedidos de estadia.
- Tabelas detalhadas de todas as submissões guardadas na base de dados.

---

## 🗄️ Arquitetura de Base de Dados (SQL & Docker)

A aplicação inclui suporte nativo duplo:
1. **SQLite (`wedding.db`):** Ativo por omissão para testes imediatos sem dependências adicionais.
2. **PostgreSQL em Docker (`docker-compose.yml`):**
   - Basta executar `docker compose up -d` na pasta `wedding-website` e definir `DATABASE_URL=postgres://wedding_user:ines_antonio_db_2027@localhost:5432/wedding_db`.

---

## ✅ Resultados dos Testes de Verificação

| Teste | Resultado | Detalhes |
|---|---|---|
| Compilação de Produção | **Passou** | `npm run build` gerou todas as 18 rotas sem avisos nem erros de TypeScript. |
| Redirecionamento Inicial | **Passou** | Acesso a `/` sem cookie redireciona com código `307` para `/login`. |
| Login Padrão (`inesantonio2027`) | **Passou** | Retorna `role: "STANDARD"` e emite cookie encriptado com `Max-Age=1296000` (15 dias). |
| Bloqueio Alojamento para Padrão | **Passou** | Tentativa de aceder a `/alojamento` com o cookie padrão redireciona para `/login?upgrade=alojamento`. |
| Login VIP (`antonioeines123`) | **Passou** | Retorna `role: "VIP_ALOJAMENTO"` e concede acesso direto ao separador Alojamento. |
| Submissão de RSVP com 3 convidados | **Passou** | Registado com sucesso na base de dados SQL com preferências Vegan e Vegetariano. |
| Oferta de Snorkeling (100€) | **Passou** | Registada com sucesso na tabela `gift_contributions`. |
| Reserva de Alojamento (4 pessoas) | **Passou** | Cálculo automático de 120€ gravado na tabela `accommodation_bookings`. |
| API Admin (`/api/admin/stats`) | **Passou** | Todos os registos e métricas agregadas foram validados a partir da base de dados SQL. |

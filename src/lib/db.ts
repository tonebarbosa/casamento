import Database from 'better-sqlite3';
import { Pool } from 'pg';
import crypto from 'crypto';
import path from 'path';

export interface AuthCredential {
  id: string;
  code_hash: string;
  role: 'STANDARD' | 'VIP_ALOJAMENTO';
  label: string;
  created_at: string;
}

export interface GuestInput {
  guestNumber: number;
  name: string;
  isVegan: boolean;
  isVegetarian: boolean;
}

export interface RsvpInput {
  responsibleName?: string;
  responsibleEmail?: string;
  responsiblePhone?: string;
  guestCount: number;
  notes?: string;
  guests: GuestInput[];
}

export interface GiftContributionInput {
  giverName: string;
  giverEmail: string;
  message?: string;
  experienceId: string;
  experienceTitle: string;
  amount: number;
}

export interface AccommodationBookingInput {
  responsibleEmail: string;
  responsiblePhone: string;
  guestCount: number;
  estimatedPrice: number;
  notes?: string;
}

export function hashCode(code: string): string {
  return crypto.createHash('sha256').update(code.trim().toLowerCase()).digest('hex');
}

const dbUrl = process.env.DATABASE_URL || 'sqlite://./wedding.db';
const isPostgres = dbUrl.startsWith('postgres://') || dbUrl.startsWith('postgresql://');

let sqliteDb: InstanceType<typeof Database> | null = null;
let pgPool: Pool | null = null;

function getSqliteDb(): InstanceType<typeof Database> {
  if (!sqliteDb) {
    const dbPath = path.resolve(process.cwd(), 'wedding.db');
    sqliteDb = new Database(dbPath);
    sqliteDb.pragma('journal_mode = WAL');
    initSqliteSchema(sqliteDb);
  }
  return sqliteDb;
}

function getPgPool(): Pool {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: dbUrl,
    });
    initPgSchema(pgPool);
  }
  return pgPool;
}

function initSqliteSchema(db: InstanceType<typeof Database>) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS auth_credentials (
      id TEXT PRIMARY KEY,
      code_hash TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL,
      label TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rsvp_submissions (
      id TEXT PRIMARY KEY,
      responsible_name TEXT NOT NULL,
      responsible_email TEXT NOT NULL,
      responsible_phone TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rsvp_guests (
      id TEXT PRIMARY KEY,
      rsvp_id TEXT NOT NULL,
      guest_number INTEGER NOT NULL,
      name TEXT NOT NULL,
      is_vegan INTEGER NOT NULL DEFAULT 0,
      is_vegetarian INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (rsvp_id) REFERENCES rsvp_submissions (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS gift_contributions (
      id TEXT PRIMARY KEY,
      giver_name TEXT NOT NULL,
      giver_email TEXT NOT NULL,
      message TEXT,
      experience_id TEXT NOT NULL,
      experience_title TEXT NOT NULL,
      amount REAL NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS accommodation_bookings (
      id TEXT PRIMARY KEY,
      responsible_email TEXT NOT NULL,
      responsible_phone TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      estimated_price REAL NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL
    );
  `);

  // Seed default credentials if not present
  const count = db.prepare('SELECT COUNT(*) as cnt FROM auth_credentials').get() as { cnt: number };
  if (count.cnt === 0) {
    const seedCred = db.prepare(`
      INSERT INTO auth_credentials (id, code_hash, role, label, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();
    // 1. inesantonio2027 -> STANDARD
    seedCred.run(
      crypto.randomUUID(),
      hashCode('inesantonio2027#'),
      'STANDARD',
      'Acesso Geral Convidados',
      now
    );

    // 2. antonioeines123 -> VIP_ALOJAMENTO
    seedCred.run(
      crypto.randomUUID(),
      hashCode('antonioeines123'),
      'VIP_ALOJAMENTO',
      'Acesso Especial com Alojamento',
      now
    );
  }
}

async function initPgSchema(pool: Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS auth_credentials (
      id TEXT PRIMARY KEY,
      code_hash TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL,
      label TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS rsvp_submissions (
      id TEXT PRIMARY KEY,
      responsible_name TEXT NOT NULL,
      responsible_email TEXT NOT NULL,
      responsible_phone TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS rsvp_guests (
      id TEXT PRIMARY KEY,
      rsvp_id TEXT NOT NULL REFERENCES rsvp_submissions(id) ON DELETE CASCADE,
      guest_number INTEGER NOT NULL,
      name TEXT NOT NULL,
      is_vegan BOOLEAN NOT NULL DEFAULT FALSE,
      is_vegetarian BOOLEAN NOT NULL DEFAULT FALSE
    );

    CREATE TABLE IF NOT EXISTS gift_contributions (
      id TEXT PRIMARY KEY,
      giver_name TEXT NOT NULL,
      giver_email TEXT NOT NULL,
      message TEXT,
      experience_id TEXT NOT NULL,
      experience_title TEXT NOT NULL,
      amount DOUBLE PRECISION NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS accommodation_bookings (
      id TEXT PRIMARY KEY,
      responsible_email TEXT NOT NULL,
      responsible_phone TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      estimated_price DOUBLE PRECISION NOT NULL,
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  const { rows } = await pool.query('SELECT COUNT(*) as cnt FROM auth_credentials');
  if (parseInt(rows[0].cnt) === 0) {
    const now = new Date();
    await pool.query(
      `INSERT INTO auth_credentials (id, code_hash, role, label, created_at)
       VALUES ($1, $2, $3, $4, $5), ($6, $7, $8, $9, $10)`,
      [
        crypto.randomUUID(),
        hashCode('inesantonio2027#'),
        'STANDARD',
        'Acesso Geral Convidados',
        now,
        crypto.randomUUID(),
        hashCode('antonioeines123'),
        'VIP_ALOJAMENTO',
        'Acesso Especial com Alojamento',
        now,
      ]
    );
  }
}

// Database query helpers
export async function findCredentialByCode(plainCode: string): Promise<AuthCredential | null> {
  const hash = hashCode(plainCode);

  if (isPostgres) {
    const pool = getPgPool();
    const { rows } = await pool.query<AuthCredential>(
      'SELECT * FROM auth_credentials WHERE code_hash = $1 LIMIT 1',
      [hash]
    );
    return rows[0] || null;
  } else {
    const db = getSqliteDb();
    const row = db
      .prepare('SELECT * FROM auth_credentials WHERE code_hash = ? LIMIT 1')
      .get(hash) as AuthCredential | undefined;
    return row || null;
  }
}

export async function createRsvp(input: RsvpInput): Promise<string> {
  const rsvpId = crypto.randomUUID();
  const now = new Date().toISOString();

  if (isPostgres) {
    const pool = getPgPool();
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `INSERT INTO rsvp_submissions (id, responsible_name, responsible_email, responsible_phone, guest_count, notes, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          rsvpId,
          input.responsibleName ?? '',
          input.responsibleEmail ?? '',
          input.responsiblePhone ?? '',
          input.guestCount,
          input.notes || null,
          now,
        ]
      );

      for (const guest of input.guests) {
        await client.query(
          `INSERT INTO rsvp_guests (id, rsvp_id, guest_number, name, is_vegan, is_vegetarian)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [
            crypto.randomUUID(),
            rsvpId,
            guest.guestNumber,
            guest.name,
            guest.isVegan,
            guest.isVegetarian,
          ]
        );
      }
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  } else {
    const db = getSqliteDb();
    const insertRsvp = db.prepare(`
      INSERT INTO rsvp_submissions (id, responsible_name, responsible_email, responsible_phone, guest_count, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const insertGuest = db.prepare(`
      INSERT INTO rsvp_guests (id, rsvp_id, guest_number, name, is_vegan, is_vegetarian)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const transaction = db.transaction(() => {
      insertRsvp.run(
        rsvpId,
        input.responsibleName ?? '',
        input.responsibleEmail ?? '',
        input.responsiblePhone ?? '',
        input.guestCount,
        input.notes || null,
        now
      );

      for (const guest of input.guests) {
        insertGuest.run(
          crypto.randomUUID(),
          rsvpId,
          guest.guestNumber,
          guest.name,
          guest.isVegan ? 1 : 0,
          guest.isVegetarian ? 1 : 0
        );
      }
    });

    transaction();
  }

  return rsvpId;
}

export async function createGiftContribution(input: GiftContributionInput): Promise<string> {
  const giftId = crypto.randomUUID();
  const now = new Date().toISOString();

  if (isPostgres) {
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO gift_contributions (id, giver_name, giver_email, message, experience_id, experience_title, amount, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        giftId,
        input.giverName,
        input.giverEmail,
        input.message || null,
        input.experienceId,
        input.experienceTitle,
        input.amount,
        now,
      ]
    );
  } else {
    const db = getSqliteDb();
    const stmt = db.prepare(`
      INSERT INTO gift_contributions (id, giver_name, giver_email, message, experience_id, experience_title, amount, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      giftId,
      input.giverName,
      input.giverEmail,
      input.message || null,
      input.experienceId,
      input.experienceTitle,
      input.amount,
      now
    );
  }

  return giftId;
}

export async function createAccommodationBooking(input: AccommodationBookingInput): Promise<string> {
  const bookingId = crypto.randomUUID();
  const now = new Date().toISOString();

  if (isPostgres) {
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO accommodation_bookings (id, responsible_email, responsible_phone, guest_count, estimated_price, notes, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        bookingId,
        input.responsibleEmail,
        input.responsiblePhone,
        input.guestCount,
        input.estimatedPrice,
        input.notes || null,
        now,
      ]
    );
  } else {
    const db = getSqliteDb();
    const stmt = db.prepare(`
      INSERT INTO accommodation_bookings (id, responsible_email, responsible_phone, guest_count, estimated_price, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      bookingId,
      input.responsibleEmail,
      input.responsiblePhone,
      input.guestCount,
      input.estimatedPrice,
      input.notes || null,
      now
    );
  }

  return bookingId;
}

export async function getStatsSummary() {
  if (isPostgres) {
    const pool = getPgPool();
    const rsvpRes = await pool.query('SELECT COUNT(*) as rsvps, COALESCE(SUM(guest_count), 0) as guests FROM rsvp_submissions');
    const vegRes = await pool.query('SELECT COUNT(*) as vegans FROM rsvp_guests WHERE is_vegan = TRUE');
    const vegetarRes = await pool.query('SELECT COUNT(*) as vegetarians FROM rsvp_guests WHERE is_vegetarian = TRUE');
    const giftRes = await pool.query('SELECT COUNT(*) as gifts, COALESCE(SUM(amount), 0) as total FROM gift_contributions');
    const accRes = await pool.query('SELECT COUNT(*) as bookings, COALESCE(SUM(guest_count), 0) as guests FROM accommodation_bookings');

    return {
      rsvpsCount: parseInt(rsvpRes.rows[0].rsvps),
      totalGuests: parseInt(rsvpRes.rows[0].guests),
      veganCount: parseInt(vegRes.rows[0].vegans),
      vegetarianCount: parseInt(vegetarRes.rows[0].vegetarians),
      giftsCount: parseInt(giftRes.rows[0].gifts),
      totalGiftAmount: parseFloat(giftRes.rows[0].total),
      accommodationBookings: parseInt(accRes.rows[0].bookings),
      accommodationGuests: parseInt(accRes.rows[0].guests),
    };
  } else {
    const db = getSqliteDb();
    const rsvpRes = db.prepare('SELECT COUNT(*) as rsvps, COALESCE(SUM(guest_count), 0) as guests FROM rsvp_submissions').get() as { rsvps: number; guests: number };
    const vegRes = db.prepare('SELECT COUNT(*) as vegans FROM rsvp_guests WHERE is_vegan = 1').get() as { vegans: number };
    const vegetarRes = db.prepare('SELECT COUNT(*) as vegetarians FROM rsvp_guests WHERE is_vegetarian = 1').get() as { vegetarians: number };
    const giftRes = db.prepare('SELECT COUNT(*) as gifts, COALESCE(SUM(amount), 0) as total FROM gift_contributions').get() as { gifts: number; total: number };
    const accRes = db.prepare('SELECT COUNT(*) as bookings, COALESCE(SUM(guest_count), 0) as guests FROM accommodation_bookings').get() as { bookings: number; guests: number };

    return {
      rsvpsCount: rsvpRes.rsvps,
      totalGuests: rsvpRes.guests,
      veganCount: vegRes.vegans,
      vegetarianCount: vegetarRes.vegetarians,
      giftsCount: giftRes.gifts,
      totalGiftAmount: giftRes.total,
      accommodationBookings: accRes.bookings,
      accommodationGuests: accRes.guests,
    };
  }
}

export async function getFullAdminData() {
  const stats = await getStatsSummary();

  if (isPostgres) {
    const pool = getPgPool();
    const rsvps = await pool.query(`
      SELECT r.*, 
             COALESCE(json_agg(json_build_object('name', g.name, 'isVegan', g.is_vegan, 'isVegetarian', g.is_vegetarian)) FILTER (WHERE g.id IS NOT NULL), '[]') as guests
      FROM rsvp_submissions r
      LEFT JOIN rsvp_guests g ON r.id = g.rsvp_id
      GROUP BY r.id
      ORDER BY r.created_at DESC
    `);
    const gifts = await pool.query('SELECT * FROM gift_contributions ORDER BY created_at DESC');
    const bookings = await pool.query('SELECT * FROM accommodation_bookings ORDER BY created_at DESC');

    return {
      stats,
      rsvps: rsvps.rows,
      gifts: gifts.rows,
      bookings: bookings.rows,
    };
  } else {
    const db = getSqliteDb();
    const rsvps = db.prepare('SELECT * FROM rsvp_submissions ORDER BY created_at DESC').all() as Array<{ id: string; [key: string]: unknown }>;
    
    const rsvpsWithGuests = rsvps.map((r) => {
      const guests = db.prepare('SELECT name, is_vegan as isVegan, is_vegetarian as isVegetarian FROM rsvp_guests WHERE rsvp_id = ?').all(r.id);
      return {
        ...r,
        guests,
      };
    });

    const gifts = db.prepare('SELECT * FROM gift_contributions ORDER BY created_at DESC').all();
    const bookings = db.prepare('SELECT * FROM accommodation_bookings ORDER BY created_at DESC').all();

    return {
      stats,
      rsvps: rsvpsWithGuests,
      gifts,
      bookings,
    };
  }
}


import { pgTable, pgEnum, text, timestamp, uuid, integer, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('role', ['ADMIN','EDITOR','COACH','PARENT'])
export const statusEnum = pgEnum('content_status', ['DRAFT','PUBLISHED','ARCHIVED'])
export const applicationStatusEnum = pgEnum('application_status', ['PENDING','VALIDATED','REJECTED'])
export const matchStatusEnum = pgEnum('match_status', ['SCHEDULED','LIVE','FINISHED','CANCELLED'])

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull(),
  passwordHash: text('password_hash').notNull(),
  role: roleEnum('role').notNull().default('PARENT'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex('users_email_idx').on(t.email)])

export const categories = pgTable('categories', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  shortName: text('short_name').notNull(),
  birthYearMin: integer('birth_year_min'),
  birthYearMax: integer('birth_year_max'),
  active: boolean('active').notNull().default(true),
}, (t) => [uniqueIndex('categories_short_name_idx').on(t.shortName)])

export const players = pgTable('players', {
  id: uuid('id').defaultRandom().primaryKey(),
  categoryId: uuid('category_id').references(() => categories.id),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  position: text('position'),
  jerseyNumber: integer('jersey_number'),
  publicProfile: boolean('public_profile').notNull().default(false),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (t) => [index('players_category_idx').on(t.categoryId)])

export const articles = pgTable('articles', {
  id: uuid('id').defaultRandom().primaryKey(),
  authorId: uuid('author_id').references(() => users.id),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  excerpt: text('excerpt'),
  content: text('content').notNull(),
  status: statusEnum('status').notNull().default('DRAFT'),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex('articles_slug_idx').on(t.slug), index('articles_status_idx').on(t.status)])

export const matches = pgTable('matches', {
  id: uuid('id').defaultRandom().primaryKey(),
  season: text('season').notNull(),
  homeTeam: text('home_team').notNull(),
  awayTeam: text('away_team').notNull(),
  scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
  venue: text('venue'),
  homeScore: integer('home_score'),
  awayScore: integer('away_score'),
  status: matchStatusEnum('status').notNull().default('SCHEDULED'),
}, (t) => [index('matches_scheduled_idx').on(t.scheduledAt)])

export const applications = pgTable('applications', {
  id: uuid('id').defaultRandom().primaryKey(),
  categoryId: uuid('category_id').references(() => categories.id).notNull(),
  childName: text('child_name').notNull(),
  parentPhone: text('parent_phone').notNull(),
  message: text('message'),
  status: applicationStatusEnum('status').notNull().default('PENDING'),
  internalNotes: text('internal_notes'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (t) => [index('applications_status_idx').on(t.status)])

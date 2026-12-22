import postgres from 'postgres'

const sql = postgres(process.env.DATABASE_URL ?? '')

await sql`
  INSERT INTO categories (name, short_name, birth_year_min, birth_year_max)
  VALUES
    ('Moins de 13 ans', 'U13', 2011, 2013),
    ('Moins de 15 ans', 'U15', 2009, 2011),
    ('Moins de 17 ans', 'U17', 2007, 2009),
    ('Moins de 20 ans', 'U20', 2004, 2007)
  ON CONFLICT (short_name) DO NOTHING
`

await sql`
  INSERT INTO matches (season, home_team, away_team, scheduled_at, venue, status)
  VALUES
    ('2026-2027', 'FC Médiatrice', 'V. Kinte', '2026-12-27 18:00:00+01', 'Stade de la Médiatrice', 'SCHEDULED'),
    ('2026-2027', 'FC Médiatrice', 'Bambú FC', '2026-12-20 15:30:00+01', 'Stade de la Médiatrice', 'FINISHED')
  ON CONFLICT DO NOTHING
`

console.log('FC Médiatrice seed terminé')
await sql.end()

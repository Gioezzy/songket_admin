import postgres from 'postgres';

const globalForDb = global;

export const sql = globalForDb.sql || postgres(process.env.DATABASE_URL, {
  ssl: 'require',
});

if (process.env.NODE_ENV !== 'production') {
  globalForDb.sql = sql;
}

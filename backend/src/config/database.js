import pg from 'pg';import env from './environment.js';
const {Pool}=pg;
export const pool=new Pool({connectionString:env.databaseUrl,max:env.dbPoolMax,ssl:process.env.DB_SSL==='true'?{rejectUnauthorized:true}:undefined});
pool.on('error',err=>console.error('Unexpected PostgreSQL pool error:',err));
export async function query(text,params){return pool.query(text,params)}
export async function checkDatabase(){await pool.query('SELECT 1')}

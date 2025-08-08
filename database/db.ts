import 'dotenv/config'
import { Pool } from 'pg';
import {drizzle} from 'drizzle-orm/node-postgres';

export const db = drizzle(process.env.DATABASE_URL!,{logger:false});

export const pool = new Pool({
	connectionString: process.env.DATABASE_URL!,
	max: 10,
	idleTimeoutMillis: 30000,
});
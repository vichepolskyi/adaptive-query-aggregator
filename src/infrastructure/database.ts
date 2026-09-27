import { Pool } from 'pg';

const dbConfig = {
    user: 'user',
    host: '127.0.0.1',
    database: 'thesis_db',
    password: 'password'
};

export const directPool = new Pool({ ...dbConfig, port: 5432, max: 100 });
export const bouncerPool = new Pool({ ...dbConfig, port: 6432, max: 1000 });

import { Pool } from "pg";
import dotenv from "dotenv";

// Carrega as variáveis do arquivo .env
dotenv.config();

// Configuração da conexão com PostgreSQL
export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

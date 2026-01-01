import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "parking_db",
  password: "9573",
  port: 5432
});

export default pool;

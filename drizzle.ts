import mysql, { RowDataPacket } from "mysql2/promise";

export interface DatabaseConfig {
  connectionLimit: number;
  queueLimit: number;
}

export const defaultDatabaseConfig: DatabaseConfig = {
  connectionLimit: 10,
  queueLimit: 0,
};

export function createDatabasePool(
  databaseUrl: string,
  config: DatabaseConfig = defaultDatabaseConfig,
) {
  return mysql.createPool({
    uri: databaseUrl,
    connectionLimit: config.connectionLimit,
    queueLimit: config.queueLimit,
  });
}

export type DatabasePool = ReturnType<typeof createDatabasePool>;

export async function testDbConnection(pool: DatabasePool) {
  try {
    const [rows] = await pool.execute(`SHOW TABLES`);
    const tableCount = (rows as RowDataPacket[]).length;
    console.log(
      `Database connection successful. Found ${tableCount} tables in database`,
    );
    return true;
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
}

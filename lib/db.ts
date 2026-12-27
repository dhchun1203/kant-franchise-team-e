import "server-only";
import { Pool } from "pg";
import { readFileSync } from "fs";

const connectionString = process.env.DATABASE_URL;
// 배포(Vercel)에서는 인증서 내용을 환경변수로, 내 컴퓨터에서는 파일로 읽는다
const ca =
    process.env.DATABASE_CA ??
    readFileSync(process.env.DATABASE_CA_PATH!, "utf-8");

/* Pool은 DB 연결을 재사용할 수 있는 객체 */
export const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: true, ca },
    max: 5,
    connectionTimeoutMillis: 10000,
});

pool.on("error", (error) => console.error("DB pool 오류", error.message));

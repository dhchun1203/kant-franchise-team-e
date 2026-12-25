// 관리자 화면에만 쓰는 DB 조회 함수를 모은 파일
import { connection } from "next/server";
import { pool } from "@/lib/db";
// 요약 카드에 보여 줄 숫자들
export type AdminSummary = {
  userCount: number;
  menuCount: number;
};
// count(*)는 줄 수를 센다. 결과가 글자로 오기 때문에 ::int로 숫자로 바꾼다.
// AS 뒤의 이름이 결과의 칸 이름이 된다. 대문자가 있으면 큰따옴표로 감싼다.
const SUMMARY_SQL = `SELECT
  (SELECT count(*)::int FROM users) AS "userCount",
  (SELECT count(*)::int FROM menus) AS "menuCount"`;
export async function getAdminSummary(): Promise<AdminSummary> {
  // 미리 만들어 두지 않고, 페이지를 열 때마다 새로 읽게 한다.
  await connection();
  const result = await pool.query<AdminSummary>(SUMMARY_SQL);
  // 결과는 항상 한 줄이다.
  return result.rows[0];
}

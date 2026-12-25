import { pool } from "@/lib/db";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getUserById } from "./users";

// startSession 함수 작성

const SESSION_COOKIE_NAME = "session";

export async function startSession(id: number): Promise<void> {
  await connection();
  // 세션 토큰 생성
  const token = randomBytes(32).toString("hex");

  // 만료 시각(1시간) 설정
  const expiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000);

  // sessions 테이블에 세션 정보 INSERT
  const START_SESSION_SQL = `INSERT INTO sessions (session_id, user_id, expires_at) VALUES ($1, $2, $3)`;
  await pool.query(START_SESSION_SQL, [token, id, expiresAt]);

  // 브라우저에 쿠키 발급 (cookies는 쿠키를 읽고 추가 혹은 삭제할 수 있는 객체 반환)
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });
}

// endSession 함수 작성

export async function endSession(): Promise<void> {
  // 쿠키 객체 가져오기
  const cookieStore = await cookies();
  // 쿠키에서 세션 토큰 추출
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  // DB에서 세션 DELETE
  const DELETE_SESSION_SQL = `DELETE FROM sessions WHERE session_id=$1`;
  // 토큰이 만료되거나 삭제되지 않았다면 delete 실행
  token && (await pool.query(DELETE_SESSION_SQL, [token]));
  // 쿠키 삭제
  cookieStore.delete(SESSION_COOKIE_NAME);
  // 로그인 상태 종료
}

// 현재 로그인한 회원 ID 조회하는 getCurrentUserId함수

export async function getCurrentUserId(): Promise<number | null> {
  // 1. 쿠키 객체 가져오기
  const cookieStore = await cookies();
  // 2. 세션 토큰 추출
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  // 3. 토큰이 없으면 null 반환
  if (!token) return null;
  // 4. 만료되지 않은 세션의 회원 ID 조회
  const CURRENT_USER_ID_SQL = `
  SELECT user_id FROM sessions WHERE session_id = $1 AND expires_at > now()`;
  const result = await pool.query(CURRENT_USER_ID_SQL, [token]);
  // 5. 회원정보 ID 반환 (유효한 세션이 없으면 null)
  return result.rows[0]?.user_id ?? null;
}

// 12.24. 이지혜 수정
// 로그인 필요 페이지 접근 제한 함수 requireLogin + 로그인 되어있으면 회원아이디 반환
export async function requireLogin() {
  const userId = await getCurrentUserId();

  if (!userId) redirect("/users/login");

  // 로그인 상태라면 회원 ID 반환
  return userId;
}

export async function isAdmin(): Promise<boolean> {
  // 1. 로그인한 회원 번호, 로그인 전이면 null
  const userId = await getCurrentUserId();
  // 2. 로그인하지 않았으면 관리자가 아니다
  if (!userId) return false;
  // 3. 번호로 회원 정보를 읽는다.
  const user = await getUserById(userId);
  // 4. role 칸이 "admin"일 때만 true. (?, 는 회원이 없을 때 오류 대신 undefined를 준다.)
  return user?.role === "admin";
}

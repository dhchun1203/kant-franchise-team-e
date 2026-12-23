// 회원 관련 DB 처리 담당 함수들 모은 파일

import { connection } from "next/server";
import { pool } from "@/lib/db";
import { User } from "./types";

// 1. 전체 회원 조회 getUsers 함수

const GET_USERS_SQL = `SELECT * FROM users ORDER BY user_id`;

export async function getUsers(): Promise<User[]> {
  await connection();
  const result = await pool.query<User>(GET_USERS_SQL);
  return result.rows;
}

// 2. ID로 회원 조회 getUserById 함수 => 로그인 후 마이페이지 전달용

const GET_USER_BY_ID_SQL = `SELECT * FROM users WHERE user_id=$1`;

// 회원이 존재하지 않으면 undefined 가 되도록 반환 타입 추가
export async function getUserById(id: number): Promise<User | undefined> {
  await connection();
  const result = await pool.query<User>(GET_USER_BY_ID_SQL, [id]);
  return result.rows[0];
}

// 3. 이메일로 회원 조회 (로그인용)

const GET_USER_BY_EMAIL_SQL = `SELECT * FROM users WHERE email = $1`;

export async function getUserByEmail(email: string): Promise<User | undefined> {
  await connection();
  const result = await pool.query<User>(GET_USER_BY_EMAIL_SQL, [email]);
  return result.rows[0];
}
